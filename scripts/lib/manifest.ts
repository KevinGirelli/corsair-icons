import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import type { Category } from "./categories.ts";
import type { Archetype, Motion } from "./motion.ts";
import { DRAWN_STYLES, hashDrawings, type DrawnStyle } from "./svg.ts";

export interface Alias {
  name: string;
  /** Version that renamed the icon; `null` for a synonym that never was its name. */
  deprecatedIn: string | null;
}

/** One record of `icons/manifest.json`. The rules are in `icons/manifest.schema.json`. */
export interface IconRecord {
  name: string;
  component: string;
  categories: Category[];
  tags: string[];
  aliases: Alias[];
  variants: string[];
  since: string;
  source: { kind: "imported" | "original" };
  /** `false`: `icons/sharp/<name>.svg` is drawn by hand, and `pnpm icons:build` keeps it. */
  generated?: false;
  /** The shapes of the regular drawing that `duotone` paints behind it, counted from 0. */
  tone?: number[];
  /** How the animated icon moves. */
  archetype?: Archetype;
  /** What the archetype needs from the drawing: a direction, a pivot or parts. */
  motion?: Motion;
  /** A summary of the elements in `motion.parts`, written by a person who checked them. */
  partsHash?: string;
  hash: string;
}

export interface Manifest {
  $schema: string;
  schemaVersion: 1;
  icons: IconRecord[];
}

/** Styles every icon has, because only the stroke changes. */
export const WEIGHTS = ["thin", "light", "regular", "bold"];

export const MAX_TAGS = 15;

/** Plain code-point order: the same on every machine, whatever its language. */
export const byName = (a: { name: string }, b: { name: string }) =>
  a.name < b.name ? -1 : a.name > b.name ? 1 : 0;

export function componentName(name: string): string {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

export const manifestFile = (root: string) => path.join(root, "icons", "manifest.json");

export function readManifest(root: string): Manifest {
  const file = manifestFile(root);
  if (!existsSync(file)) {
    return { $schema: "./manifest.schema.json", schemaVersion: 1, icons: [] };
  }
  return JSON.parse(readFileSync(file, "utf8")) as Manifest;
}

export function writeManifest(root: string, manifest: Manifest) {
  writeFileSync(manifestFile(root), formatManifest(manifest));
}

/** Sorted by name, with the fields in a fixed order and short lists on one line. */
export function formatManifest(manifest: Manifest): string {
  const icons = [...manifest.icons].sort(byName).map((icon) => {
    const fields = [
      ["name", icon.name],
      ["component", icon.component],
      ["categories", icon.categories],
      ["tags", icon.tags],
      ["aliases", [...icon.aliases].sort(byName)],
      ["variants", icon.variants],
      ["since", icon.since],
      ["source", icon.source],
      ...(icon.generated === false ? [["generated", false]] : []),
      ...(icon.tone === undefined ? [] : [["tone", icon.tone]]),
      ...(icon.archetype === undefined ? [] : [["archetype", icon.archetype]]),
      ...(icon.motion === undefined ? [] : [["motion", orderedMotion(icon.motion)]]),
      ...(icon.partsHash === undefined ? [] : [["partsHash", icon.partsHash]]),
      ["hash", icon.hash],
    ];
    const lines = fields.map(([name, value]) => `      "${String(name)}": ${inline(value)}`);
    return `    {\n${lines.join(",\n")}\n    }`;
  });
  const list = icons.length > 0 ? `[\n${icons.join(",\n")}\n  ]` : "[]";
  return `{\n  "$schema": ${inline(manifest.$schema)},\n  "schemaVersion": ${manifest.schemaVersion},\n  "icons": ${list}\n}\n`;
}

/** The fields of `motion` in a fixed order. */
const orderedMotion = ({ direction, origin, parts }: Motion): Motion => ({
  ...(direction === undefined ? {} : { direction }),
  ...(origin === undefined ? {} : { origin }),
  ...(parts === undefined ? {} : { parts }),
});

function inline(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(inline).join(", ")}]`;
  if (value !== null && typeof value === "object") {
    const pairs = Object.entries(value).map(([key, item]) => `"${key}": ${inline(item)}`);
    return `{ ${pairs.join(", ")} }`;
  }
  return JSON.stringify(value);
}

export type IconSources = Map<string, Partial<Record<DrawnStyle, string>>>;

/** Reads every SVG under `icons/`, grouped by icon name. */
export function readSources(root: string): IconSources {
  const sources: IconSources = new Map();
  for (const style of DRAWN_STYLES) {
    const folder = path.join(root, "icons", style);
    if (!existsSync(folder)) continue;
    for (const file of readdirSync(folder).sort()) {
      if (!file.endsWith(".svg")) continue;
      const name = file.slice(0, -".svg".length);
      const source = readFileSync(path.join(folder, file), "utf8");
      sources.set(name, { ...sources.get(name), [style]: source });
    }
  }
  return sources;
}

/**
 * The fields of a record that follow from the name and the files. An icon can
 * have `sharp` without a file of it: when its corners are already square, the
 * component draws the regular shapes with square ends. `duotone` comes from
 * the `tone` of the record.
 */
export function derivedFields(
  name: string,
  files: Partial<Record<DrawnStyle, string>>,
  sharp = files.sharp !== undefined,
  duotone = false
) {
  return {
    component: componentName(name),
    variants: [
      ...WEIGHTS,
      ...(sharp ? ["sharp"] : []),
      ...(files.filled === undefined ? [] : ["filled"]),
      ...(duotone ? ["duotone"] : []),
    ],
    hash: hashDrawings(DRAWN_STYLES.flatMap((style) => files[style] ?? [])),
  };
}
