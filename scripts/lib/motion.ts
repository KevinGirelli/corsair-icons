/**
 * What every animation by hand needs from the drawing: its elements, a summary
 * of the parts it moves, and how far the ink goes past the box. CONTRIBUTING.md
 * explains the rules (A1 to A4); choreography.ts uses them.
 */
import { createHash } from "node:crypto";

import { Resvg } from "@resvg/resvg-js";

/** How far the ink may go past the 24 × 24 box at any moment of a movement. */
export const MAX_REACH = 2;

export const parseOrigin = (origin: string): [number, number] => {
  const [x = Number.NaN, y = Number.NaN] = origin.trim().split(/\s+/).map(Number);
  return [x, y];
};

/** The element lines of a drawing in the standard format, one per element. */
export const elementLines = (regular: string) => regular.trim().split("\n").slice(1, -1);

/** A summary of the parts, so a reordered drawing does not move the wrong ones (A2). */
export function partsHash(regular: string, parts: readonly number[]): string {
  const lines = elementLines(regular);
  const hash = createHash("sha256");
  for (const index of parts) hash.update(`${lines[index]?.trim() ?? ""}\n`);
  return `sha256:${hash.digest("hex")}`;
}

const SCALE_UP = 10;
/** Room around the box, more than any movement can take. */
const PAD = 5;
const SIDE = (24 + 2 * PAD) * SCALE_UP;

/** How far the ink of a drawing goes past the 24 × 24 box, in units. */
export function reach(svg: string): number {
  const pixels = new Resvg(svg, {
    fitTo: { mode: "width", value: SIDE },
    font: { loadSystemFonts: false },
  }).render().pixels;
  let minX = SIDE;
  let minY = SIDE;
  let maxX = -1;
  let maxY = -1;
  for (let at = 0; at < SIDE * SIDE; at++) {
    if ((pixels[at * 4 + 3] ?? 0) < 128) continue;
    const x = at % SIDE;
    const y = Math.floor(at / SIDE);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  if (maxX < 0) return 0;
  const box = PAD * SCALE_UP;
  const end = SIDE - box;
  const past = Math.max(box - minX, box - minY, maxX + 1 - end, maxY + 1 - end, 0);
  return past / SCALE_UP;
}

/**
 * The regular drawing with SVG transforms: one on the whole of it, and one on
 * each element that has its own. `faded` gives some elements an opacity. The
 * last `apart` elements stay out of the transform of the whole.
 */
export function posed(
  regular: string,
  whole: string | undefined,
  each: ReadonlyMap<number, string> = new Map(),
  faded: ReadonlyMap<number, number> = new Map(),
  apart = 0
): string {
  const lines = regular.trim().split("\n");
  const [open = "", ...rest] = lines;
  const close = rest.pop() ?? "</svg>";
  const header = open
    .replace('viewBox="0 0 24 24"', `viewBox="${-PAD} ${-PAD} ${24 + 2 * PAD} ${24 + 2 * PAD}"`)
    .replaceAll("currentColor", "#000");
  const body = rest.map((line, index) => {
    const transform = each.get(index);
    const opacity = faded.get(index);
    if (transform === undefined && opacity === undefined) return line;
    const attributes = [
      transform === undefined ? "" : ` transform="${transform}"`,
      opacity === undefined ? "" : ` opacity="${opacity}"`,
    ].join("");
    return `<g${attributes}>${line}</g>`;
  });
  const outside = body.splice(body.length - apart);
  const all = whole ? [`<g transform="${whole}">`, ...body, "</g>"] : body;
  return [header, ...all, ...outside, close].join("\n");
}
