/**
 * The components draw `thin`, `light` and `bold` from the regular drawing by
 * changing only the stroke width. Here each icon is drawn in those widths and
 * its shape compared with the regular one: the pieces of ink and the holes in
 * them. When a count changes, two lines touch, a gap closes or a line comes
 * apart, and a person has to look at it (W1 to W3 in CONTRIBUTING.md).
 */
import { Resvg } from "@resvg/resvg-js";

/** The stroke width of each style the components make from the regular drawing. */
export const STROKE_WIDTHS = { thin: 1, light: 1.5, bold: 2.5 } as const;
export type Weight = keyof typeof STROKE_WIDTHS;

export const WEIGHT_RULES: Record<Weight, string> = { thin: "W1", light: "W2", bold: "W3" };

const REGULAR = 2;

/**
 * On a screen, a gap narrower than half a pixel looks closed. At `size` px a
 * pixel is `24 / size` units, so both drawings are compared with a stroke half
 * a pixel wider. Only `bold` is compared at these sizes: a thinner stroke only
 * opens gaps.
 */
export const SMALL_SIZES = [32, 24, 16];
const halfPixel = (size: number) => 12 / size;

const SCALE = 10;
/** Room around the canvas, so a stroke at its edge is not cut. */
const PAD = 2;
const SIDE = (24 + 2 * PAD) * SCALE;
/** Smaller regions are edge noise: a fifth of a unit across. */
const MIN_AREA = 4;

export interface Shape {
  pieces: number;
  holes: number;
}

const ink = new Uint8Array(SIDE * SIDE);
const seen = new Uint8Array(SIDE * SIDE);
const stack = new Int32Array(SIDE * SIDE);
const LAST_ROW = SIDE * (SIDE - 1);
const mark = (at: number) => {
  seen[at] = 1;
  return at;
};

/** Counts the pieces and holes of a drawing with this stroke width. */
export function measureShape(source: string, strokeWidth: number): Shape {
  const { pieces, holes } = measureSvg(
    source.replace(`stroke-width="${REGULAR}"`, `stroke-width="${strokeWidth}"`)
  );
  return { pieces, holes };
}

/** A pixel of ink in the room around the canvas. */
function inkOutside(): boolean {
  const low = PAD * SCALE;
  const high = SIDE - PAD * SCALE;
  for (let at = 0; at < ink.length; at++) {
    if (!ink[at]) continue;
    const x = at % SIDE;
    const y = Math.floor(at / SIDE);
    if (x < low || x >= high || y < low || y >= high) return true;
  }
  return false;
}

/**
 * Counts the pieces and holes of a drawing as it is written, and says whether
 * it paints outside the 24 by 24 canvas.
 */
export function measureSvg(source: string): Shape & { outside: boolean } {
  const svg = source
    .replace('viewBox="0 0 24 24"', `viewBox="${-PAD} ${-PAD} ${24 + 2 * PAD} ${24 + 2 * PAD}"`)
    .replaceAll("currentColor", "#000");
  const pixels = new Resvg(svg, {
    fitTo: { mode: "width", value: SIDE },
    // Loading the system fonts takes minutes, and icons have no text.
    font: { loadSystemFonts: false },
  }).render().pixels;
  for (let i = 0; i < ink.length; i++) ink[i] = (pixels[i * 4 + 3] ?? 0) >= 128 ? 1 : 0;
  seen.fill(0);

  const shape: Shape = { pieces: 0, holes: 0 };
  // The first pixel is in the room around the canvas: its region is the outside.
  let outside = true;
  for (let start = 0; start < ink.length; start++) {
    if (seen[start]) continue;
    const value = ink[start];
    let area = 0;
    let top = 0;
    stack[top++] = mark(start);
    while (top > 0) {
      const at = stack[--top] ?? 0;
      area++;
      const x = at % SIDE;
      if (x > 0 && !seen[at - 1] && ink[at - 1] === value) stack[top++] = mark(at - 1);
      if (x < SIDE - 1 && !seen[at + 1] && ink[at + 1] === value) stack[top++] = mark(at + 1);
      if (at >= SIDE && !seen[at - SIDE] && ink[at - SIDE] === value)
        stack[top++] = mark(at - SIDE);
      if (at < LAST_ROW && !seen[at + SIDE] && ink[at + SIDE] === value)
        stack[top++] = mark(at + SIDE);
    }
    if (outside) {
      outside = false;
      continue;
    }
    if (area < MIN_AREA) continue;
    if (value) shape.pieces++;
    else shape.holes++;
  }
  return { ...shape, outside: inkOutside() };
}

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** How the shape changes, in words: `1 piece becomes 2`. */
export const changes = (from: Shape, to: Shape) =>
  (["pieces", "holes"] as const)
    .filter((key) => from[key] !== to[key])
    .map((key) => {
      const word = key === "pieces" ? "piece" : "hole";
      return `${count(from[key], word)} ${from[key] === 1 ? "becomes" : "become"} ${to[key]}`;
    });

/** Where the shape of an icon changes in a style, under the rule of that style. */
export function weightProblems(source: string): { rule: string; message: string }[] {
  const problems: { rule: string; message: string }[] = [];
  const regular = measureShape(source, REGULAR);
  for (const [weight, width] of Object.entries(STROKE_WIDTHS) as [Weight, number][]) {
    const found = changes(regular, measureShape(source, width));
    if (found.length > 0) {
      problems.push({ rule: WEIGHT_RULES[weight], message: `in ${weight}, ${found.join(", ")}` });
    }
  }
  if (problems.some(({ rule }) => rule === WEIGHT_RULES.bold)) return problems;

  for (const size of SMALL_SIZES) {
    const before = measureShape(source, REGULAR + halfPixel(size));
    const after = measureShape(source, STROKE_WIDTHS.bold + halfPixel(size));
    // A thicker line only joins pieces and closes holes; more of them is noise.
    if (after.pieces >= before.pieces && after.holes >= before.holes) continue;
    const found = changes(before, after).join(", ");
    problems.push({ rule: WEIGHT_RULES.bold, message: `in bold at ${size} px, ${found}` });
    break;
  }
  return problems;
}
