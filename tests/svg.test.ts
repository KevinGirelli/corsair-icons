// @vitest-environment node
import { expect, test } from "vitest";

import { roundPath } from "../scripts/lib/path.ts";
import { paintedBox, parseSvg, writeSvg } from "../scripts/lib/svg.ts";

const shapes = (text: string) => parseSvg(`<svg>${text}</svg>`).shapes;
const box = (text: string) => {
  const { minX, minY, maxX, maxY } = paintedBox(shapes(text));
  return [minX, minY, maxX, maxY].map((side) => Number(side.toFixed(2)));
};

test.each([
  ["a script", "<svg><script>alert(1)</script></svg>", "<script> is not allowed"],
  ["a group", '<svg><g><path d="M1 1" /></g></svg>', "<g> is not allowed"],
  ["an event handler", '<svg><path d="M1 1" onclick="x" /></svg>', '"onclick" is not allowed'],
  ["a style", '<svg><path d="M1 1" style="x" /></svg>', '"style" is not allowed'],
  ["loose text", '<svg>hello<path d="M1 1" /></svg>', "unexpected text"],
  ["text after the end", '<svg><path d="M1 1" /></svg> x', "text after </svg>"],
  ["nothing to draw", "<svg></svg>", "empty"],
  ["another root", '<path d="M1 1" />', "the root is not <svg>"],
])("a source with %s is refused", (_, source, message) => {
  expect(() => parseSvg(source)).toThrow(message);
});

test("the same drawing always gives the same text", () => {
  const one = shapes('<circle r="1" fill="none" cy="2" cx="3"></circle>');
  const other = shapes("<circle cx='3' cy='2' r='1' fill='none'/>");
  expect(writeSvg("regular", one)).toBe(writeSvg("regular", other));
  expect(writeSvg("regular", one)).toContain('<circle cx="3" cy="2" r="1" fill="none" />');
});

test("the painted box includes the stroke and the widest point of a curve", () => {
  expect(box('<rect x="3" y="4" width="18" height="16" rx="2" />')).toEqual([2, 3, 22, 21]);
  expect(box('<line x1="4" y1="20" x2="20" y2="4" />')).toEqual([3, 3, 21, 21]);
  expect(box('<polygon points="12 3 21 20 3 20" />')).toEqual([2, 2, 22, 21]);
  expect(box('<ellipse cx="12" cy="12" rx="9" ry="5" />')).toEqual([2, 6, 22, 18]);
  // Half a circle: both ends are on the same row, the arc goes nine above it.
  expect(box('<path d="M3 12a9 9 0 0 1 18 0" />')).toEqual([2, 2, 22, 13]);
  // The control points are at 0, and the curve only gets to 3.
  expect(box('<path d="M4 12C4 0 20 0 20 12" />')).toEqual([3, 2, 21, 13]);
  // A control point repeated by `s`, in relative coordinates.
  expect(box('<path d="m4 12c0-4 8-4 8 0s8 4 8 0" />')).toEqual([3, 8, 21, 16]);
});

test("rounding a path keeps compact arc flags apart", () => {
  expect(roundPath("M1.23456 2a2 2 0 012.00004 0")).toBe(
    roundPath("M1.23456 2a2 2 0 0 1 2.00004 0")
  );
  expect(roundPath("M1.23456 2a2 2 0 012.00004 0")).toMatch(/^M1\.235 2a2 2 0 0 1 2 0$/);
});
