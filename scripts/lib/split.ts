/**
 * The pieces of one line of a drawing, for `split` in an animation by hand:
 * each one then moves as a part of its own. The file writes them, and here they
 * are measured against the line: together they draw it again, no more, no less.
 */
import { parsePath } from "./path.ts";
import type { Shape } from "./svg.ts";

type Point = [x: number, y: number];

/** A straight line, or a cubic curve with its two control points. */
type Segment =
  | { kind: "line"; points: [Point, Point] }
  | { kind: "cubic"; points: [Point, Point, Point, Point] };

const lerp = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];

const line = (from: Point, to: Point): Segment => ({ kind: "line", points: [from, to] });

/** An arc as cubics of at most a quarter turn, from the SVG specification, appendix B.2.4. */
function arcCubics(from: Point, values: number[], to: Point): [Point, Point, Point, Point][] {
  const [radiusX = 0, radiusY = 0, rotation = 0, large = 0, sweep = 0] = values;
  let rx = Math.abs(radiusX);
  let ry = Math.abs(radiusY);
  if (rx === 0 || ry === 0 || (from[0] === to[0] && from[1] === to[1])) {
    return [[from, lerp(from, to, 1 / 3), lerp(from, to, 2 / 3), to]];
  }
  const phi = (rotation * Math.PI) / 180;
  const cos = Math.cos(phi);
  const sin = Math.sin(phi);
  const dx = (from[0] - to[0]) / 2;
  const dy = (from[1] - to[1]) / 2;
  const px = cos * dx + sin * dy;
  const py = -sin * dx + cos * dy;
  const tooSmall = (px / rx) ** 2 + (py / ry) ** 2;
  if (tooSmall > 1) {
    rx *= Math.sqrt(tooSmall);
    ry *= Math.sqrt(tooSmall);
  }
  const below = rx ** 2 * py ** 2 + ry ** 2 * px ** 2;
  const scale =
    (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx ** 2 * ry ** 2 - below) / below));
  const cxp = (scale * rx * py) / ry;
  const cyp = (-scale * ry * px) / rx;
  const cx = cos * cxp - sin * cyp + (from[0] + to[0]) / 2;
  const cy = sin * cxp + cos * cyp + (from[1] + to[1]) / 2;

  const start = Math.atan2((py - cyp) / ry, (px - cxp) / rx);
  const end = Math.atan2((-py - cyp) / ry, (-px - cxp) / rx);
  const turn = 2 * Math.PI;
  const span = sweep ? (end - start + turn) % turn : -((start - end + turn) % turn);

  const count = Math.max(1, Math.ceil(Math.abs(span) / (Math.PI / 2) - 1e-9));
  const step = span / count;
  const handle = (4 / 3) * Math.tan(step / 4);
  const at = (angle: number): Point => [
    cx + rx * Math.cos(angle) * cos - ry * Math.sin(angle) * sin,
    cy + rx * Math.cos(angle) * sin + ry * Math.sin(angle) * cos,
  ];
  const tangent = (angle: number): Point => [
    -rx * Math.sin(angle) * cos - ry * Math.cos(angle) * sin,
    -rx * Math.sin(angle) * sin + ry * Math.cos(angle) * cos,
  ];
  return Array.from({ length: count }, (_, index) => {
    const a = start + step * index;
    const b = a + step;
    const p0 = index === 0 ? from : at(a);
    const p3 = index === count - 1 ? to : at(b);
    const [ta, tb] = [tangent(a), tangent(b)];
    return [
      p0,
      [p0[0] + handle * ta[0], p0[1] + handle * ta[1]],
      [p3[0] - handle * tb[0], p3[1] - handle * tb[1]],
      p3,
    ];
  });
}

/** The path a shape follows, as lines and cubics. */
function segmentsOf({ tag, attributes }: Shape): Segment[] {
  const number = (name: string) => Number(attributes[name] ?? 0);
  if (tag === "line") {
    return [line([number("x1"), number("y1")], [number("x2"), number("y2")])];
  }
  if (tag === "polyline" || tag === "polygon") {
    const values = (attributes.points ?? "")
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    const points: Point[] = [];
    for (let index = 0; index + 1 < values.length; index += 2) {
      points.push([values[index] ?? 0, values[index + 1] ?? 0]);
    }
    const segments = points.slice(1).map((point, index) => line(points[index] ?? point, point));
    const first = points[0];
    const last = points.at(-1);
    if (tag === "polygon" && first && last) segments.push(line(last, first));
    return segments;
  }
  if (tag !== "path") throw new Error(`<${tag}> cannot be split: use a path, line or polyline`);

  const segments: Segment[] = [];
  let at: Point = [0, 0];
  let start: Point = [0, 0];
  let control: { kind: "c" | "q"; point: Point } | undefined;
  for (const { code, values } of parsePath(attributes.d ?? "")) {
    const kind = code.toLowerCase();
    const relative = code === kind;
    const point = (index: number): Point => [
      (values[index] ?? 0) + (relative ? at[0] : 0),
      (values[index + 1] ?? 0) + (relative ? at[1] : 0),
    ];
    const mirrored = (wanted: "c" | "q"): Point =>
      control?.kind === wanted ? [2 * at[0] - control.point[0], 2 * at[1] - control.point[1]] : at;
    let next: Point = at;
    let nextControl: typeof control;
    switch (kind) {
      case "m":
        next = point(0);
        start = next;
        break;
      case "l":
        next = point(0);
        segments.push(line(at, next));
        break;
      case "h":
        next = [(values[0] ?? 0) + (relative ? at[0] : 0), at[1]];
        segments.push(line(at, next));
        break;
      case "v":
        next = [at[0], (values[0] ?? 0) + (relative ? at[1] : 0)];
        segments.push(line(at, next));
        break;
      case "c":
      case "s": {
        const offset = kind === "c" ? 2 : 0;
        const first = kind === "c" ? point(0) : mirrored("c");
        const second = point(offset);
        next = point(offset + 2);
        segments.push({ kind: "cubic", points: [at, first, second, next] });
        nextControl = { kind: "c", point: second };
        break;
      }
      case "q":
      case "t": {
        const handle = kind === "q" ? point(0) : mirrored("q");
        next = point(kind === "q" ? 2 : 0);
        segments.push({
          kind: "cubic",
          points: [at, lerp(at, handle, 2 / 3), lerp(next, handle, 2 / 3), next],
        });
        nextControl = { kind: "q", point: handle };
        break;
      }
      case "a": {
        next = point(5);
        for (const points of arcCubics(at, values, next)) {
          segments.push({ kind: "cubic", points });
        }
        break;
      }
      case "z":
        next = start;
        if (at[0] !== start[0] || at[1] !== start[1]) segments.push(line(at, start));
        break;
    }
    at = next;
    control = nextControl;
  }
  return segments;
}

const SAMPLES = 32;

function cubicAt([p0, p1, p2, p3]: [Point, Point, Point, Point], t: number): Point {
  const a = lerp(p0, p1, t);
  const b = lerp(p1, p2, t);
  const c = lerp(p2, p3, t);
  return lerp(lerp(a, b, t), lerp(b, c, t), t);
}

/** A shape as short straight steps, close enough to a curve to measure it. */
function stepsOf(shape: Shape): [Point, Point][] {
  return segmentsOf(shape).flatMap(({ kind, points }) => {
    if (kind === "line") return [points];
    const along = Array.from({ length: SAMPLES + 1 }, (_, step) => cubicAt(points, step / SAMPLES));
    return along.slice(1).map((to, index): [Point, Point] => [along[index] ?? to, to]);
  });
}

const lengthOf = (steps: readonly [Point, Point][]) =>
  steps.reduce((sum, [from, to]) => sum + Math.hypot(to[0] - from[0], to[1] - from[1]), 0);

/** How far a point is from the nearest of some steps. */
function away(point: Point, steps: readonly [Point, Point][]): number {
  let least = Infinity;
  for (const [from, to] of steps) {
    const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
    const square = dx * dx + dy * dy;
    const along = square && ((point[0] - from[0]) * dx + (point[1] - from[1]) * dy) / square;
    const [x, y] = lerp(from, to, Math.min(1, Math.max(0, along)));
    least = Math.min(least, Math.hypot(point[0] - x, point[1] - y));
  }
  return least;
}

/** The first point of some steps that is not on the others, looking every tenth of a unit. */
function strayPoint(
  steps: readonly [Point, Point][],
  others: readonly [Point, Point][]
): Point | undefined {
  for (const [from, to] of steps) {
    const count = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 0.1);
    for (let index = 0; index <= count; index++) {
      const point = lerp(from, to, index / Math.max(1, count));
      if (away(point, others) > OFF) return point;
    }
  }
  return undefined;
}

/** How far a piece may be from the line, in units: what rounding to three places moves. */
const OFF = 0.02;
/** How much longer or shorter the pieces may be than the line, together, as a share. */
const LONGER = 0.005;

const near = (point: Point) => point.map((value) => Math.round(value * 100) / 100).join(" ");

/**
 * The pieces of a shape, from their path data, in any order: each a path with
 * the shape's paint and corners. Throws when they do not draw the shape again: one goes off
 * its line, some of the line is missing, or two draw the same stretch.
 */
export function piecesOf(shape: Shape, segments: readonly string[]): Shape[] {
  const { fill } = shape.attributes;
  if (fill !== undefined && fill !== "none") {
    throw new Error("a filled shape cannot be split: its pieces would fill other areas");
  }
  const line = stepsOf(shape);
  const paint = Object.fromEntries(
    Object.entries(shape.attributes).filter(([name]) =>
      ["fill", "fill-rule", "stroke-miterlimit"].includes(name)
    )
  );
  const pieces = segments.map((d): Shape => ({ tag: "path", attributes: { d, ...paint } }));
  const drawn = pieces.map(stepsOf);
  drawn.forEach((steps, index) => {
    if (lengthOf(steps) === 0) throw new Error(`segment ${index} has no length`);
    const stray = strayPoint(steps, line);
    if (stray) throw new Error(`segment ${index} leaves the element at ${near(stray)}`);
  });
  const missing = strayPoint(line, drawn.flat());
  if (missing) throw new Error(`no segment draws the element at ${near(missing)}`);
  const [total, whole] = [lengthOf(drawn.flat()), lengthOf(line)];
  if (Math.abs(total - whole) > whole * LONGER) {
    throw new Error(
      `the segments draw ${total.toFixed(2)} units and the element has ${whole.toFixed(2)}: two draw the same stretch`
    );
  }
  return pieces;
}

/** Every direction around: a circle, an ellipse or a round corner turns through all of them. */
const AROUND: Point[] = Array.from({ length: 16 }, (_, index) => {
  const angle = (index * Math.PI) / 16;
  return [Math.cos(angle), Math.sin(angle)];
});

/** A stroke this long is only its round ends: a dot, like the one of `circle-help`. */
const DOT = 0.1;

/**
 * Whether a shape is a small solid dot, a filled circle or a stroke too short to
 * be a line: it has no line to thicken, a stretch only makes it an oval.
 */
export function isDot(shape: Shape): boolean {
  const { tag, attributes } = shape;
  if (tag === "circle") return Number(attributes.r) <= 1 && attributes.fill === "currentColor";
  return ["path", "line", "polyline"].includes(tag) && lengthOf(stepsOf(shape)) <= DOT;
}

/**
 * The directions a shape's line runs in, as unit vectors: a stretch of the
 * shape thickens its line where it runs across the stretch. Curves give a
 * direction at each of a few points.
 */
export function directionsOf(shape: Shape): Point[] {
  const { tag, attributes } = shape;
  if (tag === "circle" || tag === "ellipse") return AROUND;
  if (tag === "rect") {
    const round = Number(attributes.rx ?? attributes.ry ?? 0) > 0;
    return round
      ? AROUND
      : [
          [1, 0],
          [0, 1],
        ];
  }
  const unit = ([x, y]: Point): Point[] => {
    const length = Math.hypot(x, y);
    return length > 1e-9 ? [[x / length, y / length]] : [];
  };
  return segmentsOf(shape).flatMap((segment): Point[] => {
    if (segment.kind === "line") {
      const [from, to] = segment.points;
      return unit([to[0] - from[0], to[1] - from[1]]);
    }
    const [p0, p1, p2, p3] = segment.points;
    return [0, 0.25, 0.5, 0.75, 1].flatMap((t) => {
      const u = 1 - t;
      return unit([
        3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]),
        3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]),
      ]);
    });
  });
}
