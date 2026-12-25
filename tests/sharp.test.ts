// @vitest-environment node
import { expect, test } from "vitest";

import { checkIcons } from "../scripts/lib/check.ts";
import {
  sharpenPath,
  sharpenShapes,
  sharpProblems,
  sharpStyle,
  withSquareEnds,
} from "../scripts/lib/sharp.ts";
import { parseSvg } from "../scripts/lib/svg.ts";
import { checkInput, CIRCLE, svg } from "./icon-files.ts";

const shapesOf = (shapes: string) => parseSvg(`<svg>${shapes}</svg>`).shapes;

test.each([
  [
    "a square with rounded corners",
    "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
    "M5 3L21 3L21 21L3 21L3 3L5 3Z",
  ],
  ["an open corner", "M4 4v14a2 2 0 0 0 2 2h14", "M4 4L4 20L20 20"],
  ["a corner that opens the path", "M3 5a2 2 0 0 1 2-2h14v18H3z", "M3 5L3 3L19 3L19 21L3 21Z"],
  ["a corner drawn as a curve", "M4 4v14c0 1.1.9 2 2 2h14", "M4 4L4 20L20 20"],
  ["a curve that opens the path", "M3 5c0-1.1.9-2 2-2h14v18H3z", "M3 5L3 3L19 3L19 21L3 21Z"],
  ["a curve of radius 3", "M4 4v13c0 1.66 1.34 3 3 3h13", "M4 4L4 20L20 20"],
  // The points of these curves are a little off, with one decimal: popsicle and popcorn.
  ["a curve in a slanted corner", "M10 10l8.1 8.1c.9.7 2.1.7 2.9-.1l5-5", "M10 10L19.5 19.5L26 13"],
  ["a curve that is not a right angle", "M4 8h16c.5 0 .9.4.8 1l-2.6 12", "M4 8L21.017 8L18.2 21"],
])("%s becomes a point", (_, path, sharp) => {
  expect(sharpenPath(path)).toBe(sharp);
});

test.each([
  ["a half circle", "M10 15v-4a2 2 0 0 0-4 0v4"],
  ["a large arc", "M3 12a9 9 0 0 1 9-9h9"],
  ["an arc next to a curve", "M4 4h8a2 2 0 0 1 2 2c0 4 2 6 4 8"],
  ["an arc that does not touch its lines", "M4 4h8a2 2 0 0 0 2 2v8"],
  ["lines that almost turn back", "M4 4L20 5a1 1 0 0 1 0 2L4 8"],
  ["a path without arcs", "M4 4h16v16"],
  ["an arc at the open end of a path", "M19 3H5a2 2 0 0 0-2 2"],
  ["a curve at the open end of a path", "M4 4h10c1.1 0 2 .9 2 2"],
  ["a large curve", "M4 4v12c0 2.2 1.8 4 4 4h12"],
  ["a curve longer on one side", "M4 4v14c0 1.1 1.5 2 4 2h12"],
  ["a curve flatter than a corner", "M4 4v14c0 .2 1.8 2 2 2h14"],
  ["a curve that does not touch its lines", "M4 4v14c1.1 0 2 .9 2 2h14"],
  ["a curve that turns the other way", "M4 4h8c0 1.1.9 2 2 2v8"],
  ["the tip of a knife, as in utensils", "M21 15V2a5 5 0 0 0-5 5v6"],
])("%s stays as it is", (_, path) => {
  expect(sharpenPath(path)).toBe(path);
});

test("a drawing loses its corners and keeps the curves of its shape", () => {
  // The shirt: its collar is a half circle, its hem has an arc on one side and a curve on the other.
  const shirt = "M20 4L16 2a4 4 0 0 1-8 0L4 4V10H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10H20z";
  expect(sharpenPath(shirt)).toBe("M20 4L16 2A4 4 0 0 1 8 2L4 4L4 10L6 10L6 22L18 22L18 10L20 10Z");
  // The hook of a question mark, all curves.
  const mark = "M9 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3";
  expect(sharpenPath(mark)).toBe(mark);
});

test("a rect loses small rounded corners and keeps large ones", () => {
  const { shapes, changed } = sharpenShapes(
    shapesOf(
      '<rect x="3" y="3" width="18" height="8" rx="2" /><rect x="3" y="13" width="18" height="8" rx="4" />'
    )
  );
  expect(changed).toBe(true);
  expect(shapes.map(({ attributes }) => attributes.rx)).toEqual([undefined, "4"]);
  expect(sharpenShapes(shapesOf(CIRCLE)).changed).toBe(false);
});

test("an icon without rounded corners needs no drawing of its own", () => {
  expect(sharpStyle(svg(CIRCLE))).toEqual({ kind: "same" });
});

test("an icon with rounded corners gets a drawing with square ones", () => {
  expect(sharpStyle(svg('<rect x="3" y="3" width="18" height="18" rx="2" />'))).toEqual({
    kind: "drawn",
    source: svg('<rect x="3" y="3" width="18" height="18" />', "sharp"),
  });
});

test("a corner that would reach past the canvas is cut flat, or the icon has no sharp", () => {
  // A join of 53 degrees near the edge: at a limit of 4 it reaches past 0.
  const wedge = svg('<path d="M3 21 12 2l9 19" />');
  const style = sharpStyle(wedge);
  expect(style.kind).toBe("drawn");
  expect(style.kind === "drawn" && style.source).toContain('stroke-miterlimit="2"');
  // A right angle on the corner of the canvas reaches past it even at 2.
  expect(sharpStyle(svg('<path d="M.5 12V.5H12" />'))).toEqual({
    kind: "none",
    reason: "outside",
  });
});

test("a sharp drawing that changes the shape needs a W4 exception", () => {
  // Round ends that pass each other diagonally meet when they are square.
  const lines = svg('<path d="M4 6h6" /><path d="M11.6 7.6v8" />');
  expect(sharpStyle(lines)).toEqual({ kind: "none", reason: "shape" });
  expect(sharpStyle(lines, true)).toEqual({ kind: "same" });
  expect(sharpProblems(lines, withSquareEnds(lines))).toEqual([
    { rule: "W4", message: "in sharp, 2 pieces become 1" },
  ]);
});

test("the check runs the sharp rules on the file, or on the regular drawing", () => {
  const sharp = () => [{ rule: "W4", message: "in sharp, 1 piece becomes 2" }];
  const regular = svg(CIRCLE);
  const input = checkInput({ ring: { regular } }, ([record]) => {
    record?.variants.splice(4, 0, "sharp");
  });
  expect(checkIcons({ ...input, sharp, squareEnds: withSquareEnds })).toEqual([
    { file: "icons/regular/ring.svg", rule: "W4", message: "in sharp, 1 piece becomes 2" },
  ]);
  const exceptions = [{ icon: "ring", rule: "W4", reason: "Still reads." }];
  expect(checkIcons({ ...input, sharp, squareEnds: withSquareEnds, exceptions })).toEqual([]);
});

test("only a sharp drawing takes a miter limit, and only 2", () => {
  const limited = (limit: string) =>
    svg(`<rect x="3" y="3" width="18" height="18" stroke-miterlimit="${limit}" />`, "sharp");
  const rules = (files: { regular: string; sharp?: string }) =>
    checkIcons(checkInput({ square: files })).map(({ rule }) => rule);
  const regular = svg('<rect x="3" y="3" width="18" height="18" rx="2" />');
  expect(rules({ regular, sharp: limited("2") })).toEqual([]);
  expect(rules({ regular, sharp: limited("3") })).toEqual(["G4"]);
  expect(
    rules({ regular: svg('<rect x="3" y="3" width="18" height="18" stroke-miterlimit="2" />') })
  ).toEqual(["G4"]);
});

test("a record that says its sharp is drawn by hand needs the file", () => {
  const regular = svg('<rect x="3" y="3" width="18" height="18" rx="2" />');
  const problems = checkIcons(
    checkInput({ square: { regular } }, ([record]) => {
      if (record) record.generated = false;
    })
  );
  expect(problems).toContainEqual({
    file: "icons/regular/square.svg",
    rule: "M1",
    message: 'says "generated": false and has no icons/sharp/square.svg',
  });
});
