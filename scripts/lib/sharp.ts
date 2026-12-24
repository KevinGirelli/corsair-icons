/**
 * `sharp` draws the regular icon with square ends and mitred joins. That alone
 * leaves the rounded corners round: most of them are small arcs between two
 * straight lines, and `rect` rounds its corners with `rx`. Here each of those
 * corners becomes a point where the two lines meet.
 *
 * Only a small arc that joins two straight lines, touching both, is a corner.
 * Anything else is part of the drawing and stays: circles, curves, large arcs,
 * an arc next to a curve, and the half circle at the end of a line.
 */
import { parsePath, round } from "./path.ts";
import { parseSvg, writeSvg, type Shape } from "./svg.ts";
import { changes, measureSvg } from "./weights.ts";

/** Arcs and `rx` up to this radius are rounded corners. Larger ones are drawn on purpose. */
export const CORNER_RADIUS = 3;

/**
 * How far a corner may be from the ends of its arc, in radii: 1 at a right
 * angle, about 3.7 at 30 degrees. Lines closer to turning back stay round.
 */
const MAX_REACH = 4;

/** How far from parallel two directions may be, in radians: coordinates have 3 decimals. */
const ANGLE_TOLERANCE = 0.02;

interface Point {
  x: number;
  y: number;
}

/** One segment with absolute coordinates. `from` is where it starts. */
type Segment =
  | { kind: "M"; to: Point }
  | { kind: "L"; from: Point; to: Point }
  | { kind: "C"; from: Point; c1: Point; c2: Point; to: Point }
  | { kind: "Q"; from: Point; c1: Point; to: Point }
  | {
      kind: "A";
      from: Point;
      rx: number;
      ry: number;
      rotation: number;
      large: number;
      sweep: number;
      to: Point;
    }
  | { kind: "Z"; from: Point; to: Point };

/** A straight segment: a line, or the line that closes a path. */
type Line = Extract<Segment, { kind: "L" | "Z" }>;

/** Rewrites path data as absolute `M`, `L`, `C`, `Q`, `A` and `Z` segments. */
function absoluteSegments(data: string): Segment[] {
  const segments: Segment[] = [];
  let at: Point = { x: 0, y: 0 };
  let start: Point = at;
  let control: { kind: "c" | "q"; point: Point } | undefined;

  for (const { code, values } of parsePath(data)) {
    const kind = code.toLowerCase();
    const relative = code === kind;
    const point = (index: number): Point => ({
      x: (values[index] ?? 0) + (relative ? at.x : 0),
      y: (values[index + 1] ?? 0) + (relative ? at.y : 0),
    });
    const mirrored = (wanted: "c" | "q"): Point =>
      control?.kind === wanted
        ? { x: 2 * at.x - control.point.x, y: 2 * at.y - control.point.y }
        : at;
    let next: typeof control;
    let to: Point;

    switch (kind) {
      case "m":
        to = point(0);
        segments.push({ kind: "M", to });
        start = to;
        break;
      case "l":
        to = point(0);
        segments.push({ kind: "L", from: at, to });
        break;
      case "h":
        to = { x: (values[0] ?? 0) + (relative ? at.x : 0), y: at.y };
        segments.push({ kind: "L", from: at, to });
        break;
      case "v":
        to = { x: at.x, y: (values[0] ?? 0) + (relative ? at.y : 0) };
        segments.push({ kind: "L", from: at, to });
        break;
      case "c":
      case "s": {
        const c1 = kind === "c" ? point(0) : mirrored("c");
        const offset = kind === "c" ? 2 : 0;
        const c2 = point(offset);
        to = point(offset + 2);
        segments.push({ kind: "C", from: at, c1, c2, to });
        next = { kind: "c", point: c2 };
        break;
      }
      case "q":
      case "t": {
        const c1 = kind === "q" ? point(0) : mirrored("q");
        to = point(kind === "q" ? 2 : 0);
        segments.push({ kind: "Q", from: at, c1, to });
        next = { kind: "q", point: c1 };
        break;
      }
      case "a": {
        const [rx = 0, ry = 0, rotation = 0, large = 0, sweep = 0] = values;
        to = point(5);
        segments.push({ kind: "A", from: at, rx, ry, rotation, large, sweep, to });
        break;
      }
      default:
        to = start;
        segments.push({ kind: "Z", from: at, to });
    }
    at = to;
    control = next;
  }
  return segments;
}

const n = (value: number) => String(round(value));

function writeSegments(segments: Segment[]): string {
  return segments
    .map((segment) => {
      switch (segment.kind) {
        case "M":
        case "L":
          return `${segment.kind}${n(segment.to.x)} ${n(segment.to.y)}`;
        case "C": {
          const { c1, c2, to } = segment;
          return `C${[c1.x, c1.y, c2.x, c2.y, to.x, to.y].map(n).join(" ")}`;
        }
        case "Q": {
          const { c1, to } = segment;
          return `Q${[c1.x, c1.y, to.x, to.y].map(n).join(" ")}`;
        }
        case "A": {
          const { rx, ry, rotation, large, sweep, to } = segment;
          return `A${[rx, ry, rotation].map(n).join(" ")} ${large} ${sweep} ${n(to.x)} ${n(to.y)}`;
        }
        case "Z":
          return "Z";
      }
    })
    .join("");
}

const minus = (a: Point, b: Point): Point => ({ x: a.x - b.x, y: a.y - b.y });
const length = (v: Point) => Math.hypot(v.x, v.y);
const unit = (v: Point): Point => ({ x: v.x / length(v), y: v.y / length(v) });
const cross = (a: Point, b: Point) => a.x * b.y - a.y * b.x;
const dot = (a: Point, b: Point) => a.x * b.x + a.y * b.y;
const same = (a: Point, b: Point) => Math.abs(cross(a, b)) < ANGLE_TOLERANCE && dot(a, b) > 0;

/** The straight segment that ends where `index` starts, in a closed path going round. */
function lineBefore(segments: Segment[], index: number): Line | undefined {
  for (let i = index - 1; i >= 0; i--) {
    const segment = segments[i];
    if (!segment || segment.kind === "M") break;
    // A closing line of no length does not turn the path.
    if (segment.kind === "Z" && length(minus(segment.to, segment.from)) < 1e-9) continue;
    return segment.kind === "L" || segment.kind === "Z" ? segment : undefined;
  }
  // The arc opens its subpath: the line before it is the last one, if the path closes.
  const [last, before] = closingOf(segments, index);
  return last ?? before;
}

/** The last segment of the subpath that holds `index`, and the one before a closing line of no length. */
function closingOf(segments: Segment[], index: number): [Line | undefined, Line | undefined] {
  let end = index;
  while (end + 1 < segments.length && segments[end + 1]?.kind !== "M") end++;
  const last = segments[end];
  if (last?.kind !== "Z") return [undefined, undefined];
  if (length(minus(last.to, last.from)) > 1e-9) return [last, undefined];
  const before = segments[end - 1];
  return [undefined, before?.kind === "L" ? before : undefined];
}

/** The straight segment that starts where `index` ends, going round a closed path. */
function lineAfter(segments: Segment[], index: number): Line | undefined {
  const next = segments[index + 1];
  if (next?.kind === "L") return next;
  if (next?.kind !== "Z") return undefined;
  if (length(minus(next.to, next.from)) > 1e-9) return next;
  // The arc ends where the path started: the next line is the first one.
  let first = index;
  while (first > 0 && segments[first]?.kind !== "M") first--;
  const after = segments[first + 1];
  return after?.kind === "L" ? after : undefined;
}

/** The center of a circular arc, from the SVG specification, appendix B.2.4. */
function arcCenter(from: Point, to: Point, r: number, large: number, sweep: number) {
  const half = { x: (from.x - to.x) / 2, y: (from.y - to.y) / 2 };
  const radius = Math.max(r, length(half));
  const scale =
    (large === sweep ? -1 : 1) *
    Math.sqrt(Math.max(0, (radius ** 2 - dot(half, half)) / dot(half, half)));
  return {
    x: scale * half.y + (from.x + to.x) / 2,
    y: -scale * half.x + (from.y + to.y) / 2,
  };
}

/** The direction an arc leaves `point` in, along its sweep. */
function arcTangent(center: Point, point: Point, sweep: number): Point {
  const radius = unit(minus(point, center));
  return sweep ? { x: -radius.y, y: radius.x } : { x: radius.y, y: -radius.x };
}

/** Where the lines through `a` along `u` and through `b` along `v` meet. */
function meet(a: Point, u: Point, b: Point, v: Point): Point | undefined {
  const det = cross(u, v);
  if (Math.abs(det) < 1e-9) return undefined;
  const t = cross(minus(b, a), v) / det;
  return { x: a.x + t * u.x, y: a.y + t * u.y };
}

/** The point an arc rounds off, or nothing when the arc is not a rounded corner. */
function cornerOf(segments: Segment[], index: number): Point | undefined {
  const arc = segments[index];
  if (arc?.kind !== "A") return undefined;
  const { from, to, rx, ry, large, sweep } = arc;
  const r = Math.abs(rx);
  if (large || r === 0 || r > CORNER_RADIUS || Math.abs(r - Math.abs(ry)) > 1e-6) return undefined;

  const before = lineBefore(segments, index);
  const after = lineAfter(segments, index);
  if (!before || !after) return undefined;
  const u = unit(minus(before.to, before.from));
  const v = unit(minus(after.to, after.from));
  if (![u.x, u.y, v.x, v.y].every(Number.isFinite)) return undefined;

  const center = arcCenter(from, to, r, large, sweep);
  if (!same(u, arcTangent(center, from, sweep)) || !same(v, arcTangent(center, to, sweep))) {
    return undefined;
  }
  const corner = meet(from, u, to, v);
  // The corner lies ahead of the line before and behind the line after, and
  // near the arc: lines that almost turn back would meet far away.
  if (
    !corner ||
    dot(minus(corner, from), u) < 0 ||
    dot(minus(to, corner), v) < 0 ||
    length(minus(corner, from)) > MAX_REACH * r
  ) {
    return undefined;
  }
  return corner;
}

/** The path with each rounded corner turned into a point. The same text when none is. */
export function sharpenPath(data: string): string {
  const segments = absoluteSegments(data);
  const corners = segments.map((_, index) => cornerOf(segments, index));
  if (corners.every((corner) => corner === undefined)) return data;

  const sharp = segments.flatMap((segment, index): Segment[] => {
    const corner = corners[index];
    if (!corner || segment.kind !== "A") return [segment];
    return [
      { kind: "L", from: segment.from, to: corner },
      { kind: "L", from: corner, to: segment.to },
    ];
  });
  return writeSegments(dropStraightPoints(sharp));
}

/** Joins two lines that go on in the same direction, so a corner is a single point. */
function dropStraightPoints(segments: Segment[]): Segment[] {
  const result: Segment[] = [];
  for (const segment of segments) {
    const previous = result.at(-1);
    if (
      segment.kind === "L" &&
      previous?.kind === "L" &&
      length(minus(segment.to, segment.from)) > 1e-9 &&
      length(minus(previous.to, previous.from)) > 1e-9 &&
      same(unit(minus(previous.to, previous.from)), unit(minus(segment.to, segment.from)))
    ) {
      result[result.length - 1] = { kind: "L", from: previous.from, to: segment.to };
      continue;
    }
    result.push(segment);
  }
  return result;
}

/** The shapes of the regular drawing with square corners, and whether any changed. */
export function sharpenShapes(shapes: Shape[]): { shapes: Shape[]; changed: boolean } {
  let changed = false;
  const sharp = shapes.map((shape): Shape => {
    const { tag, attributes } = shape;
    if (tag === "path" && attributes.d !== undefined) {
      const d = sharpenPath(attributes.d);
      if (d === attributes.d) return shape;
      changed = true;
      return { tag, attributes: { ...attributes, d } };
    }
    if (tag === "rect") {
      const radius = Number(attributes.rx ?? attributes.ry ?? 0);
      if (radius === 0 || radius > CORNER_RADIUS) return shape;
      changed = true;
      const square = Object.entries(attributes).filter(([name]) => name !== "rx" && name !== "ry");
      return { tag, attributes: Object.fromEntries(square) };
    }
    return shape;
  });
  return { shapes: sharp, changed };
}

/**
 * A mitred join reaches further than the line the farther its angle closes:
 * at the default limit of 4, up to four times the stroke. When that takes the
 * paint past the canvas, a limit of 2 cuts the joins under 60 degrees flat.
 */
export const MITER_LIMITS = [undefined, "2"] as const;

/** The `sharp` style of an icon, from its regular drawing. */
export type SharpStyle =
  /** The regular shapes with square ends: the component needs no drawing of it. */
  | { kind: "same" }
  /** A drawing of its own, for `icons/sharp/<name>.svg`. */
  | { kind: "drawn"; source: string }
  /**
   * Even at a limit of 2, square corners paint past the canvas (`outside`), or
   * change the shape without a W4 exception (`shape`): it needs a drawing by hand.
   */
  | { kind: "none"; reason: "outside" | "shape" };

/** The regular drawing as the component draws it in `sharp`. */
export const withSquareEnds = (regular: string) => writeSvg("sharp", parseSvg(regular).shapes);

/**
 * Works out the `sharp` style of an icon: the first miter limit that keeps the
 * paint on the canvas and the shape of the regular drawing. With `shapeMayChange`
 * (a W4 exception), the shape need not stay. Draws the icon, so it takes a few
 * milliseconds.
 */
export function sharpStyle(regular: string, shapeMayChange = false): SharpStyle {
  const { shapes, changed } = sharpenShapes(parseSvg(regular).shapes);
  const shape = measureSvg(regular);
  let reason: "outside" | "shape" = "outside";
  for (const limit of MITER_LIMITS) {
    const limited = limit
      ? shapes.map(({ tag, attributes }): Shape => ({
          tag,
          attributes: { ...attributes, "stroke-miterlimit": limit },
        }))
      : shapes;
    const source = writeSvg("sharp", limited);
    const drawn = measureSvg(source);
    if (drawn.outside) continue;
    if (!shapeMayChange && changes(shape, drawn).length > 0) {
      reason = "shape";
      continue;
    }
    return changed || limit ? { kind: "drawn", source } : { kind: "same" };
  }
  return { kind: "none", reason };
}

/**
 * Where the `sharp` drawing breaks a rule: it paints past the canvas (G3), or
 * its shape differs from the regular one (W4), because a corner closed a gap
 * or a square end reached another line.
 */
export function sharpProblems(regular: string, sharp: string): { rule: string; message: string }[] {
  const before = measureSvg(regular);
  const after = measureSvg(sharp);
  const problems: { rule: string; message: string }[] = [];
  if (after.outside) problems.push({ rule: "G3", message: "in sharp, paints past 0 to 24" });
  const found = changes(before, after);
  if (found.length > 0) problems.push({ rule: "W4", message: `in sharp, ${found.join(", ")}` });
  return problems;
}
