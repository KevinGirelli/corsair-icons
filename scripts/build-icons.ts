/**
 * Writes everything that comes from the SVGs and the manifest: the `sharp`
 * drawings, the components for the web and for React Native, both registries,
 * the fields of the manifest that follow from the drawings, and the coverage report.
 *
 *   pnpm icons:build            writes what changed and deletes what is left over
 *   pnpm icons:build --check    writes nothing; fails when a file is out of date
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import {
  buildMotion,
  movementOf,
  MOTION_FOLDER,
  readChoreographies,
  type Trigger,
} from "./lib/choreography.ts";
import { isApproved, readApprovals } from "./lib/approval.ts";
import { animatedComponent, nativeComponent, webComponent } from "./lib/components.ts";
import { COVERAGE, coverageReport, readMostUsed } from "./lib/coverage.ts";
import { toneCandidates } from "./lib/duotone.ts";
import { settled } from "./lib/ink.ts";
import {
  byName,
  derivedFields,
  formatManifest,
  readManifest,
  readSources,
} from "./lib/manifest.ts";
import { buildRegistry, NATIVE, WEB } from "./lib/registry.ts";
import { sharpStyle } from "./lib/sharp.ts";
import { DRAWN_STYLES, parseSvg, unreadable, writeSvg } from "./lib/svg.ts";

const COMPONENT_FOLDERS = ["registry/default/components/icons", "registry/native/components/icons"];
/** The animated icons of the web. React Native gets them after the prototype on devices. */
const ANIMATED_FOLDER = "registry/default/components/icons/animated";
/** Written from the regular drawings, never by hand. */
const SHARP_FOLDER = "icons/sharp";
/** Written by hand, next to the generated files. */
const HANDWRITTEN = "icon.tsx";
/** The icons that wait for a drawing by hand, written by the build. */
const PENDING = "icons/pending.json";

const PENDING_REASONS = {
  outside: "square corners paint past the canvas, even at a miter limit of 2",
  shape: "square ends or corners change the shape (W4)",
};

/** One icon per line, so a diff shows which ones came and went. */
function formatPending(sharp: { icon: string; reason: string }[]): string {
  const lines = [...sharp]
    .sort((a, b) => byName({ name: a.icon }, { name: b.icon }))
    .map(
      ({ icon, reason }) =>
        `    { "icon": ${JSON.stringify(icon)}, "reason": ${JSON.stringify(reason)} }`
    );
  const list = lines.length > 0 ? `[\n${lines.join(",\n")}\n  ]` : "[]";
  return `{\n  "sharp": ${list}\n}\n`;
}

/**
 * Every generated file and its text, by path from the root. The loop turns
 * after each icon, to free what was drawn (see `settled`).
 */
export async function buildFiles(root: string): Promise<Map<string, string>> {
  const files = new Map<string, string>();
  const sources = readSources(root);
  const exceptionsFile = path.join(root, "icons", "exceptions.json");
  const exceptions = existsSync(exceptionsFile)
    ? (JSON.parse(readFileSync(exceptionsFile, "utf8")) as { icon: string; rule: string }[])
    : [];
  /** A W4 exception says the shape of the icon may change in `sharp`. */
  const reshaped = new Set(exceptions.filter(({ rule }) => rule === "W4").map(({ icon }) => icon));

  const manifest = readManifest(root);
  /** Their `sharp` drawing is made by hand: the build keeps it. */
  const handDrawn = new Set(
    manifest.icons.filter((icon) => icon.generated === false).map((icon) => icon.name)
  );

  /** Icons that have `sharp`, with or without a drawing of it. */
  const sharp = new Set<string>();
  /** Icons that need a `sharp` drawing by hand, and why. */
  const pending: { icon: string; reason: string }[] = [];
  for (const [name, drawings] of sources) {
    await settled();
    for (const style of DRAWN_STYLES) {
      const source = drawings[style];
      if (source === undefined || (style === "sharp" && !handDrawn.has(name))) continue;
      const reason = unreadable(source);
      if (reason) throw new Error(`icons/${style}/${name}.svg cannot be read: ${reason}`);
      const formatted = writeSvg(style, parseSvg(source).shapes);
      drawings[style] = formatted;
      files.set(`icons/${style}/${name}.svg`, formatted);
    }

    if (handDrawn.has(name)) {
      if (drawings.sharp === undefined) {
        throw new Error(`"${name}" says "generated": false and has no icons/sharp/${name}.svg`);
      }
      sharp.add(name);
      continue;
    }
    delete drawings.sharp;
    if (drawings.regular === undefined) continue;
    const style = sharpStyle(drawings.regular, reshaped.has(name));
    if (style.kind === "none") {
      pending.push({ icon: name, reason: PENDING_REASONS[style.reason] });
      continue;
    }
    sharp.add(name);
    if (style.kind === "drawn") {
      drawings.sharp = style.source;
      files.set(`icons/sharp/${name}.svg`, style.source);
    }
  }
  files.set(PENDING, formatPending(pending));

  manifest.icons = manifest.icons.map((icon) => {
    const drawings = sources.get(icon.name);
    if (!drawings) throw new Error(`"${icon.name}" is in the manifest and has no SVG`);
    const duotone = icon.tone !== undefined;
    return { ...icon, ...derivedFields(icon.name, drawings, sharp.has(icon.name), duotone) };
  });
  files.set("icons/manifest.json", formatManifest(manifest));
  const mostUsed = readMostUsed(root);
  if (mostUsed) {
    const withoutClosedShape: string[] = [];
    for (const name of mostUsed.icons) {
      await settled();
      const regular = sources.get(name)?.regular;
      if (regular !== undefined && toneCandidates(regular).length === 0) {
        withoutClosedShape.push(name);
      }
    }
    files.set(COVERAGE, coverageReport(manifest, mostUsed, withoutClosedShape));
  }

  const records = new Map(manifest.icons.map((icon) => [icon.name, icon]));
  const choreographies = readChoreographies(root);
  const approvals = readApprovals(root);
  /** What the site previews and the docs recommend, for the animations by hand. */
  const triggers = new Map<string, Trigger>();
  for (const [name, drawings] of sources) {
    await settled();
    // Only a `sharp` file is left of the icon: it goes with the leftovers.
    if (drawings.regular === undefined && drawings.filled === undefined) continue;
    const record = records.get(name);
    if (!record) {
      throw new Error(`"${name}" has an SVG and no record in icons/manifest.json`);
    }
    const [web, native] = COMPONENT_FOLDERS;
    const options = { sharp: sharp.has(name), tone: record.tone };
    files.set(`${web}/${name}.tsx`, webComponent(name, drawings, options));
    files.set(`${native}/${name}.tsx`, nativeComponent(name, drawings, options));
    if (drawings.regular !== undefined && record.archetype === "custom") {
      const choreography = choreographies.get(name);
      if (!choreography) {
        throw new Error(
          `"${name}" says "archetype": "custom" and has no ${MOTION_FOLDER}/${name}.json`
        );
      }
      const movement = movementOf(record, choreographies, sources);
      // A movement the design review has not approved as it is gets no animated copy (A6).
      if (!movement || !isApproved(approvals, name, movement)) continue;
      const motion = buildMotion(movement.choreography, movement.drawings, movement.base);
      triggers.set(name, motion.trigger);
      files.set(`${ANIMATED_FOLDER}/${name}.tsx`, animatedComponent(name, motion.engine));
    }
  }

  // Sorted like the manifest on disk.
  const sorted = JSON.parse(formatManifest(manifest)) as typeof manifest;
  files.set("registry.json", buildRegistry(sorted, WEB, triggers));
  files.set("registry/native/registry.json", buildRegistry(sorted, NATIVE));
  return files;
}

/** Generated files of icons, or of styles, that no longer exist. */
function leftovers(root: string, files: Map<string, string>): string[] {
  return [...COMPONENT_FOLDERS, ANIMATED_FOLDER, SHARP_FOLDER].flatMap((folder) => {
    if (!existsSync(path.join(root, folder))) return [];
    return readdirSync(path.join(root, folder))
      .filter((name) => /\.(tsx|svg)$/.test(name) && name !== HANDWRITTEN)
      .map((name) => `${folder}/${name}`)
      .filter((file) => !files.has(file));
  });
}

async function main() {
  const { values } = parseArgs({ options: { check: { type: "boolean", default: false } } });
  const root = process.cwd();
  const files = await buildFiles(root);

  const changed = [...files].filter(([file, text]) => {
    const full = path.join(root, file);
    return !existsSync(full) || readFileSync(full, "utf8") !== text;
  });
  const stale = leftovers(root, files);

  if (values.check) {
    for (const [file] of changed) console.error(`out of date: ${file}`);
    for (const file of stale) console.error(`left over: ${file}`);
    if (changed.length + stale.length > 0) {
      console.error("\n✗ Run `pnpm icons:build` and commit the result.");
      process.exit(1);
    }
    console.log(`✓ ${files.size} generated files are up to date`);
    return;
  }

  for (const [file, text] of changed) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), text);
  }
  for (const file of stale) rmSync(path.join(root, file));
  console.log(`${files.size} files, ${changed.length} written, ${stale.length} deleted`);
}

if (import.meta.main) await main();
