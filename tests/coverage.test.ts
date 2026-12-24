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
  const mostUsed = { icons: ["line", "ring", "dash"], linesOnly: ["line"] };
  const report = coverageReport(manifest, mostUsed, ["line", "dash"]);
  expect(report).toContain("| filled | 1 (33%) | 1 | 1 |");
  expect(report).toContain("- filled: `dash`");
  expect(report).toContain("| duotone | 0 (0%) | 2 | 1 |");
  expect(report).toContain("- filled, lines only: `line`");
  expect(report).toContain("- duotone, nothing closed to paint: `dash`, `line`");
  expect(report).toContain("| layout | 3 | 0 (0%) | 1 (33%) | 0 (0%) |");
  expect(report).toContain("| **all** | 3 | 0 (0%) | 1 (33%) | 0 (0%) |");
});

test("the report lists the icons with their own animation, and the most used without one", () => {
  const { manifest: moving } = checkInput({ ring, line, dash: line }, (records) => {
    for (const record of records) if (record.name === "line") record.archetype = "custom";
  });
  const report = coverageReport(moving, { icons: ["line", "ring"], linesOnly: [] });
  expect(report).toContain("| With its own animation | 1 (33%) | 1 (50%) |");
  expect(report).toContain("With its own animation: `line`");
  expect(report).toContain("Most used, still without one: `ring`");
  expect(report).not.toContain("pulse");
});
