/**
 * Reads SVG path data: to measure the box a drawing takes without a browser,
 * and to round coordinates without breaking compact arc flags (`a1 1 0 01.5.5`).
 */

/** Smallest and largest coordinate on each axis. */
export interface Box {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface PathCommand {
  code: string;
  values: number[];
}

const ARGUMENTS: Record<string, number> = {
  m: 2,
  l: 2,
  h: 1,
  v: 1,
  c: 6,
  s: 4,
  q: 4,
  t: 2,
  a: 7,
  z: 0,
};

const NUMBER = /[\s,]*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)/iy;
const FLAG = /[\s,]*([01])/y;
const COMMAND = /[\s,]*([a-z])/iy;
const REST = /[\s,]*$/y;

/** Splits path data into commands, one per set of arguments. Throws on anything else. */
export function parsePath(data: string): PathCommand[] {
  const commands: PathCommand[] = [];
  let position = 0;

  const read = (pattern: RegExp): string | undefined => {
    pattern.lastIndex = position;
    const match = pattern.exec(data);
    if (match) position = pattern.lastIndex;
    return match?.[1];
  };

  let code = "";
  for (;;) {
    REST.lastIndex = position;
    if (REST.test(data)) return commands;

    const next = read(COMMAND);
    if (next) {
      code = next;
    } else if (code === "" || code.toLowerCase() === "z") {
      throw new Error(`unexpected text at ${position} in path "${data}"`);
    } else if (code === "m" || code === "M") {
      // Extra pairs after a move are lines.
      code = code === "m" ? "l" : "L";
    }

    const count = ARGUMENTS[code.toLowerCase()];
    if (count === undefined) throw new Error(`unknown command "${code}" in path "${data}"`);
    if (commands.length === 0 && code.toLowerCase() !== "m") {
      throw new Error(`path "${data}" does not start with a move`);
    }

    const values: number[] = [];
    for (let index = 0; index < count; index++) {
      const isFlag = code.toLowerCase() === "a" && (index === 3 || index === 4);
      const value = read(isFlag ? FLAG : NUMBER);
      if (value === undefined) throw new Error(`"${code}" is missing numbers in path "${data}"`);
      values.push(Number(value));
    }
    commands.push({ code, values });
  }
}

export function round(value: number, decimals = 3): number {
  const factor = 10 ** decimals;
  // `+ 0` turns -0 into 0.
  return Math.round(value * factor) / factor + 0;
}

/** Writes path data again, with every number rounded. */
export function roundPath(data: string): string {
  return parsePath(data)
    .map(({ code, values }) => code + values.map((value) => round(value)).join(" "))
    .join("");
}

export function emptyBox(): Box {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

export function addPoint(box: Box, x: number, y: number) {
  box.minX = Math.min(box.minX, x);
  box.maxX = Math.max(box.maxX, x);
  box.minY = Math.min(box.minY, y);
  box.maxY = Math.max(box.maxY, y);
}

/** Where a cubic curve turns around on one axis, as positions between 0 and 1. */
function cubicTurns(p0: number, p1: number, p2: number, p3: number): number[] {
  const a = 3 * (-p0 + 3 * p1 - 3 * p2 + p3);
  const b = 6 * (p0 - 2 * p1 + p2);
  const c = 3 * (p1 - p0);
  if (Math.abs(a) < 1e-12) return Math.abs(b) < 1e-12 ? [] : [-c / b];
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) return [];
  const root = Math.sqrt(discriminant);
  return [(-b + root) / (2 * a), (-b - root) / (2 * a)];
}

function addCubic(box: Box, x: number[], y: number[]) {
  const [x0 = 0, x1 = 0, x2 = 0, x3 = 0] = x;
  const [y0 = 0, y1 = 0, y2 = 0, y3 = 0] = y;
  const at = (t: number, a: number, b: number, c: number, d: number) =>
    (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;

  addPoint(box, x3, y3);
  for (const t of [...cubicTurns(x0, x1, x2, x3), ...cubicTurns(y0, y1, y2, y3)]) {
    if (t > 0 && t < 1) addPoint(box, at(t, x0, x1, x2, x3), at(t, y0, y1, y2, y3));
  }
}

/** Endpoint to center conversion from the SVG specification, appendix B.2.4. */
function addArc(box: Box, x0: number, y0: number, values: number[], x: number, y: number) {
  const [radiusX = 0, radiusY = 0, rotation = 0, large = 0, sweep = 0] = values;
  addPoint(box, x, y);
  let rx = Math.abs(radiusX);
  let ry = Math.abs(radiusY);
  if (rx === 0 || ry === 0 || (x0 === x && y0 === y)) return;

  const phi = (rotation * Math.PI) / 180;
  const cos = Math.cos(phi);
  const sin = Math.sin(phi);
  const dx = (x0 - x) / 2;
  const dy = (y0 - y) / 2;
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
  const cx = cos * cxp - sin * cyp + (x0 + x) / 2;
  const cy = sin * cxp + cos * cyp + (y0 + y) / 2;

  const start = Math.atan2((py - cyp) / ry, (px - cxp) / rx);
  const end = Math.atan2((-py - cyp) / ry, (-px - cxp) / rx);
  const turn = 2 * Math.PI;
  const span = sweep ? (end - start + turn) % turn : -((start - end + turn) % turn);

  const extremes = [Math.atan2(-ry * sin, rx * cos), Math.atan2(ry * cos, rx * sin)];
  for (const angle of extremes.flatMap((value) => [value, value + Math.PI])) {
    const travelled = sweep ? (angle - start + 2 * turn) % turn : (start - angle + 2 * turn) % turn;
    if (travelled > Math.abs(span)) continue;
    addPoint(
      box,
      cx + rx * Math.cos(angle) * cos - ry * Math.sin(angle) * sin,
      cy + rx * Math.cos(angle) * sin + ry * Math.sin(angle) * cos
    );
  }
}

/** Grows `box` to hold the line the path follows, without its stroke. */
export function addPath(box: Box, data: string) {
  let x = 0;
  let y = 0;
  let startX = 0;
  let startY = 0;
  /** Second control point of the last curve, which `s` and `t` mirror. */
  let control: { kind: "c" | "q"; x: number; y: number } | undefined;

  for (const { code, values } of parsePath(data)) {
    const kind = code.toLowerCase();
    const relative = code === kind;
    const absolute = (index: number) =>
      (values[index] ?? 0) + (relative ? (index % 2 === 0 ? x : y) : 0);
    const mirrored = (wanted: "c" | "q") =>
      control?.kind === wanted ? [2 * x - control.x, 2 * y - control.y] : [x, y];
    let nextControl: typeof control;
    let toX = x;
    let toY = y;

    switch (kind) {
      case "m":
      case "l":
        [toX, toY] = [absolute(0), absolute(1)];
        addPoint(box, toX, toY);
        break;
      case "h":
        toX = absolute(0);
        addPoint(box, toX, y);
        break;
      case "v":
        toY = (values[0] ?? 0) + (relative ? y : 0);
        addPoint(box, x, toY);
        break;
      case "c":
      case "s": {
        const offset = kind === "c" ? 2 : 0;
        const [x1 = x, y1 = y] = kind === "c" ? [absolute(0), absolute(1)] : mirrored("c");
        const [x2, y2] = [absolute(offset), absolute(offset + 1)];
        [toX, toY] = [absolute(offset + 2), absolute(offset + 3)];
        addCubic(box, [x, x1, x2, toX], [y, y1, y2, toY]);
        nextControl = { kind: "c", x: x2, y: y2 };
        break;
      }
      case "q":
      case "t": {
        const [x1 = x, y1 = y] = kind === "q" ? [absolute(0), absolute(1)] : mirrored("q");
        const offset = kind === "q" ? 2 : 0;
        [toX, toY] = [absolute(offset), absolute(offset + 1)];
        // A quadratic curve written as the cubic it equals.
        addCubic(
          box,
          [x, x + (2 * (x1 - x)) / 3, toX + (2 * (x1 - toX)) / 3, toX],
          [y, y + (2 * (y1 - y)) / 3, toY + (2 * (y1 - toY)) / 3, toY]
        );
        nextControl = { kind: "q", x: x1, y: y1 };
        break;
      }
      case "a":
        toX = (values[5] ?? 0) + (relative ? x : 0);
        toY = (values[6] ?? 0) + (relative ? y : 0);
        addArc(box, x, y, values, toX, toY);
        break;
      case "z":
        [toX, toY] = [startX, startY];
        break;
    }

    x = toX;
    y = toY;
    if (kind === "m") [startX, startY] = [x, y];
    control = nextControl;
  }
}
