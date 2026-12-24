// @vitest-environment node
import { expect, test } from "vitest";

import { checkIcons } from "../scripts/lib/check.ts";
import { measureShape, weightProblems } from "../scripts/lib/weights.ts";
import { checkInput, CIRCLE, svg } from "./icon-files.ts";

/** Two lines from 4 to 20, `apart` units between their centers. */
const lines = (apart: number) => svg(`<path d="M4 8h16" /><path d="M4 ${8 + apart}h16" />`);

test("counts the pieces of ink and the holes in them", () => {
  expect(measureShape(svg(CIRCLE), 2)).toEqual({ pieces: 1, holes: 1 });
  expect(measureShape(lines(4), 2)).toEqual({ pieces: 2, holes: 0 });
  expect(measureShape(lines(1), 2)).toEqual({ pieces: 1, holes: 0 });
});

test("a drawing that keeps its shape in every weight gives no problem", () => {
  expect(weightProblems(svg(CIRCLE))).toEqual([]);
  expect(weightProblems(lines(4))).toEqual([]);
});

test("W3: lines that touch in bold", () => {
  expect(weightProblems(lines(2.25))).toEqual([
    { rule: "W3", message: "in bold, 2 pieces become 1" },
  ]);
});

test("W3: lines less than half a pixel apart in bold at a small size", () => {
  expect(weightProblems(lines(2.75))).toEqual([
    { rule: "W3", message: "in bold at 32 px, 2 pieces become 1" },
  ]);
});

test("W1 and W2: lines that touch only because of the regular stroke", () => {
  expect(weightProblems(svg('<path d="M4 8h8" /><path d="M13.6 8h6" />'))).toEqual([
    { rule: "W1", message: "in thin, 1 piece becomes 2" },
    { rule: "W2", message: "in light, 1 piece becomes 2" },
  ]);
});

test("W3: a small dot needs a dot in its center to stay solid in bold", () => {
  const dot = '<circle cx="12" cy="12" r=".5" fill="currentColor" />';
  expect(weightProblems(svg(CIRCLE + dot)).map(({ rule }) => rule)).toEqual(["W3"]);
  expect(weightProblems(svg(`${CIRCLE + dot}<path d="M12 12h.01" />`))).toEqual([]);
});

test("a weight problem takes an exception, which goes away with it", () => {
  const input = checkInput({ ring: { regular: svg(CIRCLE) } });
  const weights = () => [{ rule: "W3", message: "in bold, 2 pieces become 1" }];
  const exception = { icon: "ring", rule: "W3", reason: "The lines touch on purpose." };
  expect(checkIcons({ ...input, weights }).map(({ rule }) => rule)).toEqual(["W3"]);
  expect(checkIcons({ ...input, weights, exceptions: [exception] })).toEqual([]);
  const rules = checkIcons({ ...input, weights: () => [], exceptions: [exception] });
  expect(rules.map(({ rule }) => rule)).toEqual(["E1"]);
});
