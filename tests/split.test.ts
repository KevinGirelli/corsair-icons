// @vitest-environment node
import { Resvg } from "@resvg/resvg-js";
import { expect, test } from "vitest";

import { directionsOf, isDot, piecesOf } from "../scripts/lib/split.ts";
import { parseSvg, writeSvg, type Shape } from "../scripts/lib/svg.ts";

const SIDE = 240;

/** The ink of a regular drawing of these shapes, one value per pixel. */
function ink(shapes: Shape[]): Uint8Array {
  const pixels = new Resvg(writeSvg("regular", shapes).replaceAll("currentColor", "#000"), {
    fitTo: { mode: "width", value: SIDE },
    font: { loadSystemFonts: false },
  })
    .render()
    .pixels.filter((_, index) => index % 4 === 3);
  return Uint8Array.from(pixels);
}

const shapeOf = (text: string): Shape => {
  const [shape] = parseSvg(`<svg>${text}</svg>`).shapes;
  if (!shape) throw new Error(`no shape in ${text}`);
  return shape;
};

/** Pixels where the two paint differently, past the soft edge of the cuts. */
function apart(a: Uint8Array, b: Uint8Array): number {
  let count = 0;
  for (let at = 0; at < a.length; at++) if (Math.abs((a[at] ?? 0) - (b[at] ?? 0)) > 96) count++;
  return count;
}

test.each([
  ["a line", '<line x1="4" y1="12" x2="20" y2="12" />', ["M4 12h8", "M12 12h8"]],
  [
    "a polyline, cut at its corners",
    '<polyline points="4 17 10 11 13 14 20 7" />',
    ["M4 17l6-6", "M10 11l3 3", "M13 14 20 7"],
  ],
  [
    "a polygon, round the closing side",
    '<polygon points="12 3 21 20 3 20" />',
    ["M12 3 21 20", "M21 20H3L12 3"],
  ],
  [
    "a circle written as a path",
    '<path d="M5 12a7 7 0 1 1 7 7" />',
    ["M5 12a7 7 0 0 1 7-7", "M12 5a7 7 0 0 1 0 14"],
  ],
  [
    "a closed path, one line of it whole",
    '<path d="m6 6 12 0v12H6zm4 4h4" />',
    ["M6 6h12v12H6z", "M10 10h4"],
  ],
  ["pieces drawn the other way", '<path d="M4 4v8h8" />', ["M12 12H4", "M4 12V4"]],
])("%s: the pieces paint what the shape painted", (_, text, segments) => {
  const shape = shapeOf(text);
  const pieces = piecesOf(shape, segments);
  expect(pieces.map((piece) => piece.attributes.d)).toEqual(segments);
  for (const piece of pieces) expect(piece.tag).toBe("path");
  expect(apart(ink([shape]), ink(pieces))).toBeLessThanOrEqual(4);
  // The compare sees a missing piece.
  expect(apart(ink([shape]), ink(pieces.slice(1)))).toBeGreaterThan(50);
});

test("pieces that do not draw the shape again are refused, and say where", () => {
  const line = shapeOf('<path d="M4 12h16" />');
  const pieces =
    (...segments: string[]) =>
    () =>
      piecesOf(line, segments);
  expect(pieces("M4 12h8", "M12 12h8")).not.toThrow();
  // Rounding to three places is not off the line.
  expect(pieces("M4 12.001h8", "M12 11.999h8")).not.toThrow();
  expect(pieces("M4 12h8", "M12 12v2")).toThrow("segment 1 leaves the element at 12 12.1");
  expect(pieces("M4 12h8", "M12 12h10")).toThrow("segment 1 leaves the element at 20.1 12");
  expect(pieces("M4 12h8", "M13 12h7")).toThrow("no segment draws the element at 12.1 12");
  expect(pieces("M4 12h10", "M10 12h10")).toThrow(
    "the segments draw 20.00 units and the element has 16.00: two draw the same stretch"
  );
  // Half of a percent more is rounding; past it, two draw the same stretch.
  expect(pieces("M4 12h8.07", "M12 12h8")).not.toThrow();
  expect(pieces("M4 12h8.1", "M12 12h8")).toThrow("two draw the same stretch");
  expect(pieces("M4 12h16", "M4 12")).toThrow("segment 1 has no length");
});

test("a filled shape and a circle are not split", () => {
  const side = ["M4 4h16v16", "M20 20H4V4"];
  expect(() => piecesOf(shapeOf('<path d="M4 4h16v16H4z" fill="currentColor" />'), side)).toThrow(
    /filled/
  );
  expect(() => piecesOf(shapeOf('<circle cx="12" cy="12" r="8" />'), side)).toThrow(
    /<circle> cannot be split/
  );
});

test("the paint of the shape goes with its pieces", () => {
  const shape = shapeOf('<path d="M4 4h16" fill="none" fill-rule="evenodd" />');
  expect(piecesOf(shape, ["M4 4h8", "M12 4h8"]).map((piece) => piece.attributes)).toEqual([
    { d: "M4 4h8", fill: "none", "fill-rule": "evenodd" },
    { d: "M12 4h8", fill: "none", "fill-rule": "evenodd" },
  ]);
  // Without its limit a piece would grow a point the still icon does not have.
  const corner = shapeOf('<path d="M4 20 12 4l8 16" stroke-miterlimit="2" />');
  expect(piecesOf(corner, ["M4 20 12 4l4 8", "M16 12l4 8"])[0]?.attributes).toMatchObject({
    "stroke-miterlimit": "2",
  });
});

test("a dot is a small filled circle, or a stroke with no length to speak of", () => {
  const dot = (text: string) => isDot(shapeOf(text));
  expect(dot('<circle cx="5" cy="12" r="1" fill="currentColor" />')).toBe(true);
  expect(dot('<path d="M12 17h.01" />')).toBe(true);
  expect(dot('<line x1="12" y1="17" x2="12.01" y2="17" />')).toBe(true);
  expect(dot('<circle cx="5" cy="12" r="1" />')).toBe(false);
  expect(dot('<circle cx="5" cy="12" r="1.5" fill="currentColor" />')).toBe(false);
  expect(dot('<path d="M12 2v2" />')).toBe(false);
});

test("the directions a line runs in, for a stretch to measure", () => {
  const round = (points: [number, number][]) =>
    points.map(([x, y]) => [Math.round(x * 100) / 100 + 0, Math.round(y * 100) / 100 + 0]);
  expect(round(directionsOf(shapeOf('<path d="M4 12h16" />')))).toEqual([[1, 0]]);
  expect(round(directionsOf(shapeOf('<line x1="4" y1="4" x2="4" y2="20" />')))).toEqual([[0, 1]]);
  expect(round(directionsOf(shapeOf('<rect x="3" y="3" width="18" height="18" />')))).toEqual([
    [1, 0],
    [0, 1],
  ]);
  // Round shapes turn every way.
  expect(directionsOf(shapeOf('<circle cx="12" cy="12" r="9" />')).length).toBe(16);
  expect(directionsOf(shapeOf('<rect x="3" y="3" width="18" height="18" rx="2" />')).length).toBe(
    16
  );
  // A curve gives a direction at a few points along it: here from down to right.
  const arc = round(directionsOf(shapeOf('<path d="M4 4c0 8 8 8 16 8" />')));
  expect(arc[0]).toEqual([0, 1]);
  expect(arc.at(-1)).toEqual([1, 0]);
});
