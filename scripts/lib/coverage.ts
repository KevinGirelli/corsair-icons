/**
 * The icons used the most, and how far each style covers them and every
 * category. `pnpm icons:build` writes the report to `docs/coverage.md`.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { CATEGORIES } from "./categories.ts";
import type { Problem } from "./check.ts";
import type { Manifest } from "./manifest.ts";

/** `icons/most-used.json`, written by people. */
export interface MostUsed {
  /** The icons apps use the most, the most used first. */
  icons: string[];
  /** Icons made of lines only: filled would draw them the same, so they have none. */
  linesOnly: string[];
}

export const MOST_USED = "icons/most-used.json";
export const COVERAGE = "docs/coverage.md";

/** The styles the report counts, besides `regular`, which every icon has. */
const STYLES = ["sharp", "filled"];

export function readMostUsed(root: string): MostUsed | undefined {
  const file = path.join(root, MOST_USED);
  if (!existsSync(file)) return undefined;
  return JSON.parse(readFileSync(file, "utf8")) as MostUsed;
}

/** Names that are not icons, are there twice, or contradict a drawing. */
export function mostUsedProblems(mostUsed: MostUsed, manifest: Manifest): Problem[] {
  const records = new Map(manifest.icons.map((icon) => [icon.name, icon]));
  const problems: Problem[] = [];
  const report = (message: string) => problems.push({ file: MOST_USED, rule: "M3", message });

  for (const [field, names] of Object.entries(mostUsed)) {
    if (!Array.isArray(names) || names.some((name) => typeof name !== "string")) {
      report(`${field} is not a list of names`);
      continue;
    }
    const seen = new Set<string>();
    for (const name of names as string[]) {
      if (!records.has(name)) report(`${field}: "${name}" is not in icons/manifest.json`);
      if (seen.has(name)) report(`${field}: "${name}" is there twice`);
      seen.add(name);
    }
  }
  const listed = new Set(mostUsed.icons);
  for (const name of mostUsed.linesOnly) {
    if (!listed.has(name)) report(`linesOnly: "${name}" is not in icons`);
    if (records.get(name)?.variants.includes("filled")) {
      report(`linesOnly: "${name}" has icons/filled/${name}.svg`);
    }
  }
  return problems;
}

const row = (cells: (string | number)[]) => `| ${cells.join(" | ")} |`;
const share = (count: number, total: number) =>
  total === 0 ? "0" : `${count} (${Math.round((count / total) * 100)}%)`;
const names = (list: string[]) =>
  list.length > 0 ? list.map((name) => `\`${name}\``).join(", ") : "none";

export function coverageReport(manifest: Manifest, mostUsed: MostUsed): string {
  const has = (style: string) => (name: string) =>
    manifest.icons.find((icon) => icon.name === name)?.variants.includes(style) ?? false;

  const lines = [
    "# Coverage",
    "",
    "Written by `pnpm icons:build` from `icons/manifest.json` and `icons/most-used.json`. Do not edit it.",
    "",
    "## The most used icons",
    "",
    `\`icons/most-used.json\` lists the ${mostUsed.icons.length} icons apps use the most.`,
    "",
    row(["Style", "Has it", "Lines only", "Waits for a drawing"]),
    row(["---", "--:", "--:", "--:"]),
  ];
  const linesOnly = new Set(mostUsed.linesOnly);
  const waiting = new Map<string, string[]>();
  for (const style of STYLES) {
    const done = mostUsed.icons.filter(has(style));
    // Lines only matters to `filled`: the other styles redraw lines.
    const skipped = style === "filled" ? mostUsed.icons.filter((name) => linesOnly.has(name)) : [];
    const left = mostUsed.icons.filter((name) => !has(style)(name) && !skipped.includes(name));
    waiting.set(style, left);
    lines.push(
      row([style, share(done.length, mostUsed.icons.length), skipped.length, left.length])
    );
  }
  lines.push("", "Waiting for a drawing:", "");
  for (const [style, left] of waiting) lines.push(`- ${style}: ${names(left)}`);
  lines.push("", `Lines only, without \`filled\`: ${names([...linesOnly].sort())}`);

  lines.push(
    "",
    "## By category",
    "",
    "Each icon counts once, in its first category.",
    "",
    row(["Category", "Icons", ...STYLES]),
    row(["---", "--:", ...STYLES.map(() => "--:")])
  );
  const total = { icons: 0, styles: STYLES.map(() => 0) };
  for (const category of CATEGORIES) {
    const icons = manifest.icons.filter((icon) => icon.categories[0] === category);
    if (icons.length === 0) continue;
    const counts = STYLES.map(
      (style) => icons.filter((icon) => icon.variants.includes(style)).length
    );
    total.icons += icons.length;
    counts.forEach((count, index) => (total.styles[index] = (total.styles[index] ?? 0) + count));
    lines.push(row([category, icons.length, ...counts.map((count) => share(count, icons.length))]));
  }
  lines.push(
    row(["**all**", total.icons, ...total.styles.map((count) => share(count, total.icons))])
  );
  return `${lines.join("\n")}\n`;
}
