/**
 * The icons used the most, how far each style covers them and every
 * category, and the movement of each icon. `pnpm icons:build` writes the report to `docs/coverage.md`.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { CATEGORIES } from "./categories.ts";
import type { Problem } from "./check.ts";
import type { Manifest } from "./manifest.ts";
import { ARCHETYPES } from "./motion.ts";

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
const STYLES = ["sharp", "filled", "duotone"];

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

/**
 * `withoutClosedShape`: the most used icons with no shape `duotone` can paint,
 * so they have none.
 */
export function coverageReport(
  manifest: Manifest,
  mostUsed: MostUsed,
  withoutClosedShape: string[] = []
): string {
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
    row(["Style", "Has it", "Left out", "Waits for a drawing"]),
    row(["---", "--:", "--:", "--:"]),
  ];
  // `filled` leaves out lines, `duotone` icons with nothing closed to paint.
  const leftOut: Partial<Record<string, Set<string>>> = {
    filled: new Set(mostUsed.linesOnly),
    duotone: new Set(withoutClosedShape),
  };
  const waiting = new Map<string, string[]>();
  for (const style of STYLES) {
    const done = mostUsed.icons.filter(has(style));
    const skipped = mostUsed.icons.filter((name) => leftOut[style]?.has(name) && !has(style)(name));
    const left = mostUsed.icons.filter((name) => !has(style)(name) && !skipped.includes(name));
    waiting.set(style, left);
    lines.push(
      row([style, share(done.length, mostUsed.icons.length), skipped.length, left.length])
    );
  }
  lines.push("", "Waiting for a drawing:", "");
  for (const [style, left] of waiting) lines.push(`- ${style}: ${names(left)}`);
  lines.push(
    "",
    "Left out:",
    "",
    `- filled, lines only: ${names([...mostUsed.linesOnly].sort())}`,
    `- duotone, nothing closed to paint: ${names([...withoutClosedShape].sort())}`
  );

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

  // To review the movements by sampling: every icon that does more than `pulse`.
  lines.push(
    "",
    "## Movement",
    "",
    "The archetype of each icon in `animated-<name>`. `pulse` is the default for icons no rule or person gave another one.",
    "",
    row(["Archetype", "Icons", "Most used"]),
    row(["---", "--:", "--:"])
  );
  const by = (archetype: string) =>
    manifest.icons.filter((icon) => icon.archetype === archetype).map(({ name }) => name);
  for (const archetype of ARCHETYPES) {
    const icons = by(archetype);
    const used = mostUsed.icons.filter((name) => icons.includes(name));
    lines.push(row([archetype, share(icons.length, manifest.icons.length), used.length]));
  }
  lines.push("", "Most used, by archetype:", "");
  for (const archetype of ARCHETYPES) {
    const used = mostUsed.icons.filter((name) => by(archetype).includes(name));
    if (used.length > 0) lines.push(`- ${archetype}: ${names(used)}`);
  }
  lines.push("", "Every icon that is not `pulse`:", "");
  for (const archetype of ARCHETYPES.filter((name) => name !== "pulse")) {
    lines.push(`- ${archetype}: ${names(by(archetype))}`);
  }
  return `${lines.join("\n")}\n`;
}
