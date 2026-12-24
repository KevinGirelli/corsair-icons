// @vitest-environment node
import { Resvg } from "@resvg/resvg-js";
import { expect, test } from "vitest";

import { directionsOf, splitShape } from "../scripts/lib/split.ts";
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
  ["a line", '<line x1="4" y1="12" x2="20" y2="12" />', [0.5]],
  ["a polyline with corners", '<polyline points="4 17 10 11 13 14 20 7" />', [0.3, 0.7]],
  ["a polygon, round the closing side", '<polygon points="12 3 21 20 3 20" />', [0.25, 0.5, 0.9]],
  [
    "a path with a quad and a cubic",
    '<path d="M3 18q4-12 9-6t9-6M3 6c6 0 6 12 18 12" />',
    [0.2, 0.6],
  ],
  ["an arc, bigger than a quarter turn", '<path d="M5 12a7 7 0 1 1 7 7" />', [0.4]],
  [
    "a closed path with its relative moves",
    '<path d="m6 6 12 0v12H6zm4 4h4" />',
    [0.15, 0.55, 0.8],
  ],
  ["an arc of an ellipse, turned", '<path d="M4 14A9 5 30 0 0 20 10" />', [0.5]],
])("%s: the pieces paint what the shape painted", (_, text, at) => {
  const shape = shapeOf(text);
  const pieces = splitShape(shape, at);
  expect(pieces).toHaveLength(at.length + 1);
  for (const piece of pieces) expect(piece.tag).toBe("path");
  expect(apart(ink([shape]), ink(pieces))).toBeLessThanOrEqual(4);
  // The compare sees a missing piece.
  expect(apart(ink([shape]), ink(pieces.slice(1)))).toBeGreaterThan(50);
});

test("pieces are cut by length, not by segment", () => {
  // Two sides of 4 and 12: half of it is 4 into the long side.
  const [first, second] = splitShape(shapeOf('<polyline points="4 4 8 4 8 16" />'), [0.5]);
  expect(first?.attributes.d).toBe("M4 4L8 4L8 8");
  expect(second?.attributes.d).toBe("M8 8L8 16");
});

test("a whole closed subpath keeps its Z; a cut one draws the closing side", () => {
  const square = '<path d="M4 4h16v16H4z" />';
  // A cut on the last subpath leaves the first whole.
  const [whole] = splitShape(shapeOf(`<path d="M4 4h4v4H4zM12 12h8" />`), [0.9]);
  expect(whole?.attributes.d).toMatch(/Z/);
  const pieces = splitShape(shapeOf(square), [0.5]);
  for (const piece of pieces) expect(piece.attributes.d).not.toMatch(/Z/);
  expect(pieces[1]?.attributes.d).toMatch(/L4 4$/);
});

test("a filled shape and a shape with no length are not split", () => {
  expect(() =>
    splitShape(shapeOf('<path d="M4 4h16v16H4z" fill="currentColor" />'), [0.5])
  ).toThrow(/filled/);
  expect(() => splitShape(shapeOf('<path d="M4 4" />'), [0.5])).toThrow(/no length/);
});

test("the paint of the shape goes with its pieces", () => {
  const pieces = splitShape(shapeOf('<path d="M4 4h16" fill="none" fill-rule="evenodd" />'), [0.5]);
  expect(pieces.map((piece) => piece.attributes)).toEqual([
    { d: "M4 4L12 4", fill: "none", "fill-rule": "evenodd" },
    { d: "M12 4L20 4", fill: "none", "fill-rule": "evenodd" },
  ]);
});

test("a cut where a line of the shape ends starts the next piece there, with no dot", () => {
  // Two lines of 14: half of it is where the first one ends.
  const cross = splitShape(shapeOf('<path d="M5 12h14M12 5v14" />'), [0.5]);
  expect(cross.map((piece) => piece.attributes.d)).toEqual(["M5 12L19 12", "M12 5L12 19"]);
  // On a corner, and on one that a share of 1/3 only gets near to.
  const corner = splitShape(shapeOf('<polyline points="4 4 8 4 8 8 12 8" />'), [1 / 3, 2 / 3]);
  expect(corner.map((piece) => piece.attributes.d)).toEqual(["M4 4L8 4", "M8 4L8 8", "M8 8L12 8"]);
  // The closed line after the cut keeps its Z.
  const [, closed] = splitShape(shapeOf('<path d="M4 4h16M4 8h4v4H4z" />'), [0.5]);
  expect(closed?.attributes.d).toMatch(/Z$/);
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
