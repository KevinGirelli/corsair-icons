/**
 * `duotone` paints some closed shapes of the regular drawing behind it, in the
 * same colour at a lower opacity. The record of the icon says which ones, by
 * their place in the regular drawing: `"tone": [0]` is the first shape.
 */
import { Resvg } from "@resvg/resvg-js";

import { parsePath } from "./path.ts";
import { parseSvg, type Shape } from "./svg.ts";

const SCALE = 10;
const SIDE = 24 * SCALE;
/** In square units: less is a sliver, not a shape. */
const MIN_AREA = 4;
/** In square units. React Native fades each shape on its own, so an overlap shows darker. */
const MAX_OVERLAP = 0.5;

const near = (a: number, b: number) => Math.abs(a - b) < 0.01;

/** Whether every part of the path ends where it starts. */
function closedPath(data: string): boolean {
  let x = 0;
  let y = 0;
  let start = { x: 0, y: 0 };
  let open = false;
  for (const { code, values } of parsePath(data)) {
    const relative = code === code.toLowerCase();
    const key = code.toLowerCase();
    if (key === "z") {
      ({ x, y } = start);
      open = false;
      continue;
    }
    if (key === "m") {
      if (open && !(near(x, start.x) && near(y, start.y))) return false;
      x = (relative ? x : 0) + (values[0] ?? 0);
      y = (relative ? y : 0) + (values[1] ?? 0);
      start = { x, y };
      open = false;
      continue;
    }
    open = true;
    if (key === "h") x = (relative ? x : 0) + (values[0] ?? 0);
    else if (key === "v") y = (relative ? y : 0) + (values[0] ?? 0);
    else {
      x = (relative ? x : 0) + (values.at(-2) ?? 0);
      y = (relative ? y : 0) + (values.at(-1) ?? 0);
    }
  }
  return !open || (near(x, start.x) && near(y, start.y));
}

/** Whether a shape ends where it starts, so filling it does not add an edge. */
export function isClosed({ tag, attributes }: Shape): boolean {
  switch (tag) {
    case "line":
      return false;
    case "path":
      return closedPath(attributes.d ?? "");
    case "polyline": {
      const values = (attributes.points ?? "")
        .trim()
        .split(/[\s,]+/)
        .map(Number);
      return (
        values.length >= 6 &&
        near(values[0] ?? 0, values.at(-2) ?? 0) &&
        near(values[1] ?? 0, values.at(-1) ?? 0)
      );
    }
    default:
      return true;
  }
}

/** Which pixels these shapes cover, filled and without a stroke. */
function cover(shapes: Shape[]): Uint8Array {
  const body = shapes
    .map(({ tag, attributes }) => {
      const pairs = Object.entries(attributes)
        .filter(([name]) => name !== "fill")
        .map(([name, value]) => ` ${name}="${value}"`);
      return `<${tag}${pairs.join("")} />`;
    })
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#000" stroke="none">${body}</svg>`;
  const pixels = new Resvg(svg, {
    fitTo: { mode: "width", value: SIDE },
    font: { loadSystemFonts: false },
  }).render().pixels;
  const covered = new Uint8Array(SIDE * SIDE);
  for (let i = 0; i < covered.length; i++) covered[i] = (pixels[i * 4 + 3] ?? 0) >= 128 ? 1 : 0;
  return covered;
}

const area = (covered: Uint8Array) => covered.reduce((sum, pixel) => sum + pixel, 0) / SCALE ** 2;

/** The shapes of the regular drawing that `duotone` can paint: closed, with room inside. */
export function toneCandidates(regular: string): { index: number; area: number }[] {
  return parseSvg(regular).shapes.flatMap((shape, index) => {
    if (!isClosed(shape)) return [];
    const inside = area(cover([shape]));
    return inside < MIN_AREA ? [] : [{ index, area: inside }];
  });
}

/** Where the `tone` of an icon breaks D1 to D3 in CONTRIBUTING.md. */
export function toneProblems(regular: string, tone: number[]): { rule: string; message: string }[] {
  const { shapes } = parseSvg(regular);
  const problems: { rule: string; message: string }[] = [];
  const sorted = [...new Set(tone)].sort((a, b) => a - b);
  if (sorted.length !== tone.length || sorted.some((value, index) => value !== tone[index])) {
    problems.push({ rule: "D1", message: "tone has to list each shape once, in order" });
  }
  const picked: Shape[] = [];
  for (const index of sorted) {
    const shape = shapes[index];
    if (!shape) {
      problems.push({
        rule: "D1",
        message: `tone ${index}: the regular drawing has ${shapes.length} shapes, counted from 0`,
      });
      continue;
    }
    if (!isClosed(shape)) {
      problems.push({ rule: "D2", message: `tone ${index}: the <${shape.tag}> is not closed` });
      continue;
    }
    if (area(cover([shape])) < MIN_AREA) {
      problems.push({
        rule: "D2",
        message: `tone ${index}: the <${shape.tag}> has no room inside`,
      });
      continue;
    }
    picked.push(shape);
  }
  if (picked.length > 1) {
    const overlap =
      picked.reduce((sum, shape) => sum + area(cover([shape])), 0) - area(cover(picked));
    if (overlap > MAX_OVERLAP) {
      problems.push({
        rule: "D3",
        message: `the tone shapes overlap by ${overlap.toFixed(1)} square units`,
      });
    }
  }
  return problems;
}

/** The shapes `duotone` paints behind the regular drawing. */
export const toneShapes = (regular: string, tone: number[]): Shape[] => {
  const { shapes } = parseSvg(regular);
  return tone.flatMap((index) => shapes[index] ?? []);
};
