/**
 * Cuts one line of a drawing into pieces, by length, for `split` in an
 * animation by hand: each piece then moves as a part of its own, and together
 * they paint what the line painted, with round ends. Curves stay curves: a
 * piece of a cubic is a cubic, and an arc is drawn as the cubics it is made of.
 */
import { parsePath, round } from "./path.ts";
import type { Shape } from "./svg.ts";

type Point = [x: number, y: number];

/** A straight line, or a cubic curve with its two control points. */
type Segment =
  | { kind: "line"; points: [Point, Point]; starts: boolean; closes: boolean }
  | { kind: "cubic"; points: [Point, Point, Point, Point]; starts: boolean; closes: boolean };

const lerp = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];

const line = (from: Point, to: Point, starts: boolean, closes = false): Segment => ({
  kind: "line",
  points: [from, to],
  starts,
  closes,
});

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
    return [line([number("x1"), number("y1")], [number("x2"), number("y2")], true)];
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
    const segments = points
      .slice(1)
      .map((point, index) => line(points[index] ?? point, point, index === 0));
    const first = points[0];
    const last = points.at(-1);
    if (tag === "polygon" && first && last) segments.push(line(last, first, false, true));
    return segments;
  }
  if (tag !== "path") throw new Error(`<${tag}> cannot be split: use a path, line or polyline`);

  const segments: Segment[] = [];
  let at: Point = [0, 0];
  let start: Point = [0, 0];
  let starts = true;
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
    const push = (segment: Segment) => {
      segments.push(segment);
      starts = false;
    };
    switch (kind) {
      case "m":
        next = point(0);
        start = next;
        starts = true;
        break;
      case "l":
        next = point(0);
        push(line(at, next, starts));
        break;
      case "h":
        next = [(values[0] ?? 0) + (relative ? at[0] : 0), at[1]];
        push(line(at, next, starts));
        break;
      case "v":
        next = [at[0], (values[0] ?? 0) + (relative ? at[1] : 0)];
        push(line(at, next, starts));
        break;
      case "c":
      case "s": {
        const offset = kind === "c" ? 2 : 0;
        const first = kind === "c" ? point(0) : mirrored("c");
        const second = point(offset);
        next = point(offset + 2);
        push({ kind: "cubic", points: [at, first, second, next], starts, closes: false });
        nextControl = { kind: "c", point: second };
        break;
      }
      case "q":
      case "t": {
        const handle = kind === "q" ? point(0) : mirrored("q");
        next = point(kind === "q" ? 2 : 0);
        push({
          kind: "cubic",
          points: [at, lerp(at, handle, 2 / 3), lerp(next, handle, 2 / 3), next],
          starts,
          closes: false,
        });
        nextControl = { kind: "q", point: handle };
        break;
      }
      case "a": {
        next = point(5);
        for (const points of arcCubics(at, values, next)) {
          push({ kind: "cubic", points, starts, closes: false });
        }
        break;
      }
      case "z":
        next = start;
        if (at[0] !== start[0] || at[1] !== start[1]) push(line(at, start, starts, true));
        else {
          const last = segments.at(-1);
          if (last) last.closes = true;
        }
        starts = true;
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

/** Length from the start of a segment at each of its samples. */
function lengths(segment: Segment): number[] {
  if (segment.kind === "line") {
    const [a, b] = segment.points;
    return [0, Math.hypot(b[0] - a[0], b[1] - a[1])];
  }
  const table = [0];
  let previous = segment.points[0];
  for (let step = 1; step <= SAMPLES; step++) {
    const point = cubicAt(segment.points, step / SAMPLES);
    table.push((table.at(-1) ?? 0) + Math.hypot(point[0] - previous[0], point[1] - previous[1]));
    previous = point;
  }
  return table;
}

/** Where along a segment, from 0 to 1, a length from its start falls. */
function placeAt(table: number[], length: number): number {
  const index = table.findIndex((value) => value >= length);
  if (index <= 0) return 0;
  const before = table[index - 1] ?? 0;
  const after = table[index] ?? before;
  const within = after === before ? 0 : (length - before) / (after - before);
  return (index - 1 + within) / (table.length - 1);
}

/** A segment in two at `t`. The second one starts a piece. */
function cut(segment: Segment, t: number): [Segment, Segment] {
  if (segment.kind === "line") {
    const [a, b] = segment.points;
    const middle = lerp(a, b, t);
    return [
      { ...segment, points: [a, middle], closes: false },
      { ...segment, points: [middle, b], starts: false },
    ];
  }
  const [p0, p1, p2, p3] = segment.points;
  const a = lerp(p0, p1, t);
  const b = lerp(p1, p2, t);
  const c = lerp(p2, p3, t);
  const d = lerp(a, b, t);
  const e = lerp(b, c, t);
  const middle = lerp(d, e, t);
  return [
    { ...segment, points: [p0, a, d, middle], closes: false },
    { ...segment, points: [middle, e, c, p3], starts: false },
  ];
}

const write = (point: Point) => `${round(point[0])} ${round(point[1])}`;

/** Path data for the segments of one piece. */
function pathOf(segments: Segment[]): string {
  let data = "";
  /** Whether the open subpath began where the drawing began it, so `Z` closes the same corner. */
  let whole = false;
  segments.forEach((segment, index) => {
    if (index === 0 || segment.starts) {
      data += `M${write(segment.points[0])}`;
      whole = segment.starts;
    }
    if (segment.closes && whole && segment.kind === "line") {
      data += "Z";
      return;
    }
    if (segment.kind === "line") data += `L${write(segment.points[1])}`;
    else
      data += `C${segment.points
        .slice(1)
        .map((point) => write(point as Point))
        .join(" ")}`;
    if (segment.closes && whole) data += "Z";
  });
  return data;
}

/**
 * The pieces of a shape, cut at shares of its length (`at`, between 0 and 1,
 * in order): one more piece than cuts, each a path with the shape's paint.
 */
export function splitShape(shape: Shape, at: readonly number[]): Shape[] {
  const fill = shape.attributes.fill;
  if (fill !== undefined && fill !== "none") {
    throw new Error("a filled shape cannot be split: its pieces would fill other areas");
  }
  const segments = segmentsOf(shape);
  const tables = segments.map(lengths);
  const total = tables.reduce((sum, table) => sum + (table.at(-1) ?? 0), 0);
  if (total === 0) throw new Error("the shape has no length to split");
  const cuts = at.map((share) => share * total);

  const pieces: Segment[][] = [[]];
  // A cut this close to a corner is on it: a sliver would paint a dot there.
  const near = total * 1e-6;
  let travelled = 0;
  segments.forEach((original, index) => {
    let segment = original;
    let table = tables[index] ?? [0];
    const length = table.at(-1) ?? 0;
    let from = travelled;
    while (cuts.length > 0 && (cuts[0] ?? Infinity) < travelled + length - near) {
      const where = (cuts.shift() ?? 0) - from;
      if (where <= near) {
        pieces.push([]);
        continue;
      }
      const [before, after] = cut(segment, placeAt(table, where));
      pieces.at(-1)?.push(before);
      pieces.push([]);
      segment = after;
      from += where;
      table = lengths(segment);
    }
    pieces.at(-1)?.push(segment);
    travelled += length;
  });

  const paint = Object.fromEntries(
    Object.entries(shape.attributes).filter(([name]) => name === "fill" || name === "fill-rule")
  );
  return pieces.map((piece) => ({ tag: "path", attributes: { d: pathOf(piece), ...paint } }));
}

/** Every direction around: a circle, an ellipse or a round corner turns through all of them. */
const AROUND: Point[] = Array.from({ length: 16 }, (_, index) => {
  const angle = (index * Math.PI) / 16;
  return [Math.cos(angle), Math.sin(angle)];
});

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
