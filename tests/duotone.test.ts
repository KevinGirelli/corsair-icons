// @vitest-environment node
import { expect, test } from "vitest";

import { checkIcons } from "../scripts/lib/check.ts";
import { nativeComponent, webComponent } from "../scripts/lib/components.ts";
import { isClosed, toneCandidates, toneProblems } from "../scripts/lib/duotone.ts";
import { parseSvg } from "../scripts/lib/svg.ts";
import { checkInput, CIRCLE, svg } from "./icon-files.ts";

const shape = (markup: string) => parseSvg(`<svg>${markup}</svg>`).shapes[0]!;

test.each([
  [true, '<rect x="3" y="3" width="18" height="18" rx="2" />'],
  [true, CIRCLE],
  [true, '<path d="M3 3h18v18H3z" />'],
  [true, '<path d="M3 3h18v18H3V3" />'],
  [true, '<path d="m3 3 18 0 0 18-18 0z M8 8h8v8H8z" />'],
  [true, '<path d="M4 12a8 8 0 0 1 16 0a8 8 0 0 1 -16 0" />'],
  [true, '<polyline points="3 3 21 3 21 21 3 3" />'],
  [false, '<path d="M3 3h18v18" />'],
  [false, '<path d="M3 3h18v18H3z M8 8h8" />'],
  [false, '<polyline points="3 3 21 3 21 21" />'],
  [false, '<line x1="3" y1="3" x2="21" y2="21" />'],
])("closed is %s for %s", (closed, markup) => {
  expect(isClosed(shape(markup))).toBe(closed);
});

const BOX = svg(
  '<rect x="3" y="3" width="8" height="8" /><rect x="13" y="13" width="8" height="8" /><path d="M5 19h4" /><circle cx="18" cy="6" r="1" fill="currentColor" />'
);

test("the candidates are the closed shapes with room inside", () => {
  expect(toneCandidates(BOX).map(({ index }) => index)).toEqual([0, 1]);
});

test.each([
  [[0, 1], []],
  [[1, 0], ["D1"]],
  [[4], ["D1"]],
  [[2], ["D2"]],
  [[3], ["D2"]],
])("tone %j gives %j", (tone, rules) => {
  expect(toneProblems(BOX, tone).map(({ rule }) => rule)).toEqual(rules);
});

test("D3: tone shapes may not overlap, because React Native would paint it darker", () => {
  const stacked = svg(
    '<rect x="3" y="3" width="12" height="12" /><rect x="9" y="9" width="12" height="12" />'
  );
  expect(toneProblems(stacked, [0, 1]).map(({ rule }) => rule)).toEqual(["D3"]);
});

test("the check reads tone from the record, and duotone joins the variants", () => {
  const files = { box: { regular: BOX } };
  const input = checkInput(files, ([record]) => {
    record!.tone = [0, 1];
    record!.variants.push("duotone");
  });
  expect(checkIcons({ ...input, tone: toneProblems })).toEqual([]);

  const stale = checkInput(files, ([record]) => (record!.tone = [0, 1]));
  expect(checkIcons({ ...stale, tone: toneProblems }).map(({ rule }) => rule)).toEqual(["M2"]);

  const open = checkInput(files, ([record]) => {
    record!.tone = [2];
    record!.variants.push("duotone");
  });
  expect(checkIcons({ ...open, tone: toneProblems })).toEqual([
    { file: "icons/manifest.json", rule: "D2", message: "box: tone 2: the <path> is not closed" },
  ]);
});

test("the components copy the tone shapes from the regular drawing", () => {
  const sources = { regular: svg(`${CIRCLE}<path d="M8 12h8" />`) };
  expect(webComponent("ring", sources, { tone: [0] })).toContain(
    '  tone: <circle cx="12" cy="12" r="9" />,'
  );
  expect(nativeComponent("ring", sources, { tone: [0] })).toContain(
    '  tone: <Circle cx="12" cy="12" r="9" />,'
  );
  expect(webComponent("ring", sources)).not.toContain("tone");
});
