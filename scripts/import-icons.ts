/**
 * Turns a folder of 24 × 24 SVGs into `icons/regular/*.svg` and records in
 * `icons/manifest.json`.
 *
 *   pnpm icons:import <folder> --tags <tags.json> --since 0.1.0
 *
 * The folder stays outside this repository: only the cleaned drawings come in.
 * `--tags` is a JSON object of icon name to list of search words. Files with
 * the same drawing become one icon, and the other names its aliases.
 *
 * Running it again changes nothing. Categories, tags and the other fields
 * edited by hand are kept; only new icons get suggestions, which a person
 * reviews. The report goes to the terminal and to `dist/import-report.json`.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { suggestCategories } from "./lib/categories.ts";
import { suggestMotion } from "./lib/motion.ts";
import {
  derivedFields,
  MAX_TAGS,
  readManifest,
  readSources,
  writeManifest,
  type Alias,
  type IconRecord,
} from "./lib/manifest.ts";
import { round, roundPath } from "./lib/path.ts";
import { parseSvg, writeSvg, type Shape } from "./lib/svg.ts";

const LONG_DECIMAL = /\.\d{4,}/;

/** Applies the drawing rules that have only one possible fix. */
export function normalizeShape({ tag, attributes }: Shape): Shape {
  const clean: Record<string, string> = {};
  for (const [name, raw] of Object.entries(attributes)) {
    const value = raw.trim().replace(/\s+/g, " ");
    if (!LONG_DECIMAL.test(value)) clean[name] = value;
    else if (name === "d") clean[name] = roundPath(value);
    else clean[name] = value.replace(/-?\d*\.\d{4,}/g, (number) => String(round(Number(number))));
  }
  // An unfilled dot becomes a ring when the stroke gets thinner.
  if (tag === "circle" && Number(clean.r) <= 1) clean.fill = "currentColor";
  return { tag, attributes: clean };
}

/**
 * The stroke of a circle smaller than a quarter of the stroke width leaves an
 * unpainted ring around its center, so a filled dot of radius 0.5 turns into a
 * bubble in `bold` (2.5). A round dot in its center fills the ring in every
 * weight and is hidden under the circle in `regular`.
 */
const RING_RADIUS = 2.5 / 4;

export function solidDot(shape: Shape): Shape[] {
  const { tag, attributes } = shape;
  if (tag !== "circle" || attributes.fill !== "currentColor") return [shape];
  if (Number(attributes.r) >= RING_RADIUS) return [shape];
  const { cx = "0", cy = "0" } = attributes;
  return [shape, { tag: "path", attributes: { d: `M${cx} ${cy}h.01` } }];
}

/** Search words: lowercase, no repeats, without the name itself, at most fifteen. */
export function cleanTags(name: string, tags: string[]): { tags: string[]; cut: string[] } {
  const own = name.replaceAll("-", " ");
  const clean = tags
    .map((tag) => tag.trim().toLowerCase())
    .filter((tag) => tag !== "" && tag.replaceAll("-", " ") !== own);
  const unique = [...new Set(clean)];
  return { tags: unique.slice(0, MAX_TAGS), cut: unique.slice(MAX_TAGS) };
}

/** Of the names of one drawing: the one already used here, the one with tags, the shortest. */
export function pickName(names: string[], known: Set<string>, tagged: Set<string>): string {
  const rank = (name: string) => (known.has(name) ? 0 : tagged.has(name) ? 1 : 2);
  const [first] = [...names].sort(
    (a, b) => rank(a) - rank(b) || a.length - b.length || (a < b ? -1 : 1)
  );
  if (first === undefined) throw new Error("a drawing without a name");
  return first;
}

export interface ImportReport {
  files: number;
  icons: number;
  added: string[];
  aliases: number;
  /** Two names that were separate icons in the folder, with one drawing. */
  duplicates: { name: string; sameAs: string }[];
  ignored: { file: string; reason: string }[];
  tagsCut: { name: string; cut: string[] }[];
  withoutCategory: string[];
}

export interface ImportOptions {
  root: string;
  folder: string;
  tags: Record<string, string[]>;
  since: string;
}

export function importIcons({ root, folder, tags, since }: ImportOptions): ImportReport {
  const report: ImportReport = {
    files: 0,
    icons: 0,
    added: [],
    aliases: 0,
    duplicates: [],
    ignored: [],
    tagsCut: [],
    withoutCategory: [],
  };

  const byDrawing = new Map<string, string[]>();
  for (const file of readdirSync(folder).sort()) {
    if (!file.endsWith(".svg")) continue;
    report.files++;
    try {
      // The only thing dropped on purpose: comments, and the root attributes,
      // which are the same for every icon here.
      const source = readFileSync(path.join(folder, file), "utf8").replace(/<!--[\s\S]*?-->/g, "");
      const drawing = parseSvg(source);
      if (drawing.root.viewBox !== "0 0 24 24") throw new Error("the viewBox is not 0 0 24 24");
      const svg = writeSvg("regular", drawing.shapes.map(normalizeShape).flatMap(solidDot));
      byDrawing.set(svg, [...(byDrawing.get(svg) ?? []), file.slice(0, -".svg".length)]);
    } catch (error) {
      report.ignored.push({ file, reason: (error as Error).message });
    }
  }

  const manifest = readManifest(root);
  const records = new Map(manifest.icons.map((icon) => [icon.name, icon]));
  const known = new Set(records.keys());
  const tagged = new Set(Object.keys(tags));
  mkdirSync(path.join(root, "icons", "regular"), { recursive: true });

  for (const [svg, names] of byDrawing) {
    const name = pickName(names, known, tagged);
    const others = names.filter((other) => other !== name);
    for (const other of others) {
      if (tagged.has(other)) report.duplicates.push({ name: other, sameAs: name });
    }
    const old = records.get(name);
    if (old?.source.kind === "original") {
      report.ignored.push({ file: `${name}.svg`, reason: "an icon drawn here has this name" });
      continue;
    }
    writeFileSync(path.join(root, "icons", "regular", `${name}.svg`), svg);

    const aliases: Alias[] = old?.aliases ?? [];
    const added = others
      .filter((other) => !aliases.some((alias) => alias.name === other))
      .map((other) => ({ name: other, deprecatedIn: null }));

    const suggested = cleanTags(
      name,
      names.flatMap((each) => tags[each] ?? [])
    );
    if (suggested.cut.length > 0) report.tagsCut.push({ name, cut: suggested.cut });
    if (!old) report.added.push(name);

    // A new icon gets the movement its name suggests; a person reviews it.
    const motion = old?.archetype ? old : suggestMotion(name, svg);
    const record: IconRecord = {
      name,
      categories: old?.categories ?? suggestCategories(name),
      tags: old?.tags ?? suggested.tags,
      aliases: [...aliases, ...added],
      since: old?.since ?? since,
      source: old?.source ?? { kind: "imported" },
      archetype: motion.archetype,
      ...(motion.motion ? { motion: motion.motion } : {}),
      ...(old?.partsHash ? { partsHash: old.partsHash } : {}),
      // Replaced below, once every drawing of the icon is on disk.
      component: "",
      variants: [],
      hash: "",
    };
    records.set(name, record);
    if (record.categories.length === 0) report.withoutCategory.push(name);
  }

  const sources = readSources(root);
  const icons = [...records.values()].map((icon) => ({
    ...icon,
    ...derivedFields(icon.name, sources.get(icon.name) ?? {}, undefined, icon.tone !== undefined),
  }));
  writeManifest(root, { ...manifest, icons });

  report.icons = byDrawing.size;
  report.aliases = icons.reduce((total, icon) => total + icon.aliases.length, 0);
  return report;
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { tags: { type: "string" }, since: { type: "string" } },
  });
  const [folder] = positionals;
  if (!folder || !values.since) {
    console.error("Usage: pnpm icons:import <folder> --since <version> [--tags <tags.json>]");
    process.exit(1);
  }

  const root = process.cwd();
  const tags = values.tags
    ? (JSON.parse(readFileSync(values.tags, "utf8")) as Record<string, string[]>)
    : {};
  const report = importIcons({ root, folder, tags, since: values.since });

  mkdirSync(path.join(root, "dist"), { recursive: true });
  writeFileSync(
    path.join(root, "dist", "import-report.json"),
    `${JSON.stringify(report, null, 2)}\n`
  );

  console.log(`${report.files} files read`);
  console.log(`${report.icons} icons, ${report.added.length} of them new`);
  console.log(`${report.aliases} aliases`);
  for (const { name, sameAs } of report.duplicates) console.log(`  ${name} = ${sameAs}`);
  console.log(`${report.tagsCut.length} icons had more than ${MAX_TAGS} tags; the rest was cut`);
  console.log(`${report.withoutCategory.length} icons still need a category`);
  for (const name of report.withoutCategory) console.log(`  ${name}`);
  console.log(`${report.ignored.length} files ignored`);
  for (const { file, reason } of report.ignored) console.log(`  ${file}: ${reason}`);
  console.log("Full report: dist/import-report.json");
  if (report.ignored.length > 0) process.exitCode = 1;
}

if (import.meta.main) main();
