/** What a drawing paints, as pixels, to compare two of them. */
import { Resvg } from "@resvg/resvg-js";

/** Which pixels of a square image of an svg are at least half painted. */
export function inkOf(svg: string, side: number): Uint8Array {
  const pixels = new Resvg(svg, {
    fitTo: { mode: "width", value: side },
    font: { loadSystemFonts: false },
  }).render().pixels;
  const ink = new Uint8Array(side * side);
  for (let at = 0; at < ink.length; at++) ink[at] = (pixels[at * 4 + 3] ?? 0) >= 128 ? 1 : 0;
  return ink;
}

/**
 * Lets the event loop turn. Node frees what resvg drew only then: a movement
 * with 3,500 drawings in one synchronous pass holds almost 4 GB until its end.
 */
export const settled = (): Promise<void> => new Promise((resolve) => setImmediate(resolve));
