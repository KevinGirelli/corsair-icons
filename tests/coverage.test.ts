// @vitest-environment node
import { expect, test } from "vitest";

import { coverageReport, mostUsedProblems } from "../scripts/lib/coverage.ts";
import { checkInput, CIRCLE, svg } from "./icon-files.ts";

const ring = { regular: svg(CIRCLE), filled: svg('<path d="M3 3h18v18H3z" />', "filled") };
const line = { regular: svg('<path d="M5 12h14" /><path d="M12 5v14" />') };
const { manifest } = checkInput({ ring, line, dash: line });

const messages = (icons: string[], linesOnly: string[]) =>
  mostUsedProblems({ icons, linesOnly }, manifest).map(({ rule, message }) => `${rule} ${message}`);

test("M3: the most used icons are icons, once, and lines only means no filled", () => {
  expect(messages(["ring", "line"], ["line"])).toEqual([]);
  expect(messages(["ring", "gone", "ring"], [])).toEqual([
    'M3 icons: "gone" is not in icons/manifest.json',
    'M3 icons: "ring" is there twice',
  ]);
  expect(messages(["line"], ["dash", "ring"])).toEqual([
    'M3 linesOnly: "dash" is not in icons',
    'M3 linesOnly: "ring" is not in icons',
    'M3 linesOnly: "ring" has icons/filled/ring.svg',
  ]);
});

test("the report counts each style in the most used icons and in each category", () => {
  const report = coverageReport(manifest, { icons: ["line", "ring", "dash"], linesOnly: ["line"] });
  expect(report).toContain("| filled | 1 (33%) | 1 | 1 |");
  expect(report).toContain("- filled: `dash`");
  expect(report).toContain("Lines only, without `filled`: `line`");
  expect(report).toContain("| layout | 3 | 0 (0%) | 1 (33%) |");
  expect(report).toContain("| **all** | 3 | 0 (0%) | 1 (33%) |");
});
