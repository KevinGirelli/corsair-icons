/**
 * Writes everything that comes from the SVGs and the manifest: the components
 * for the web and for React Native, both registries, and the fields of the
 * manifest that follow from the drawings.
 *
 *   pnpm icons:build            writes what changed and deletes what is left over
 *   pnpm icons:build --check    writes nothing; fails when a file is out of date
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { nativeComponent, webComponent } from "./lib/components.ts";
import { derivedFields, formatManifest, readManifest, readSources } from "./lib/manifest.ts";
import { buildRegistry, NATIVE, WEB } from "./lib/registry.ts";
import { DRAWN_STYLES, parseSvg, writeSvg } from "./lib/svg.ts";

const COMPONENT_FOLDERS = ["registry/default/components/icons", "registry/native/components/icons"];
/** Written by hand, next to the generated files. */
const HANDWRITTEN = "icon.tsx";

/** Every generated file and its text, by path from the root. */
export function buildFiles(root: string): Map<string, string> {
  const files = new Map<string, string>();
  const sources = readSources(root);

  for (const [name, drawings] of sources) {
    for (const style of DRAWN_STYLES) {
      const source = drawings[style];
      if (source === undefined) continue;
      const formatted = writeSvg(style, parseSvg(source).shapes);
      drawings[style] = formatted;
      files.set(`icons/${style}/${name}.svg`, formatted);
    }
  }

  const manifest = readManifest(root);
  manifest.icons = manifest.icons.map((icon) => {
    const drawings = sources.get(icon.name);
    if (!drawings) throw new Error(`"${icon.name}" is in the manifest and has no SVG`);
    return { ...icon, ...derivedFields(icon.name, drawings) };
  });
  files.set("icons/manifest.json", formatManifest(manifest));

  const known = new Set(manifest.icons.map((icon) => icon.name));
  for (const [name, drawings] of sources) {
    if (!known.has(name)) {
      throw new Error(`"${name}" has an SVG and no record in icons/manifest.json`);
    }
    const [web, native] = COMPONENT_FOLDERS;
    files.set(`${web}/${name}.tsx`, webComponent(name, drawings));
    files.set(`${native}/${name}.tsx`, nativeComponent(name, drawings));
  }

  // Sorted like the manifest on disk.
  const sorted = JSON.parse(formatManifest(manifest)) as typeof manifest;
  files.set("registry.json", buildRegistry(sorted, WEB));
  files.set("registry/native/registry.json", buildRegistry(sorted, NATIVE));
  return files;
}

/** Components of icons that no longer exist. */
function leftovers(root: string, files: Map<string, string>): string[] {
  return COMPONENT_FOLDERS.flatMap((folder) => {
    if (!existsSync(path.join(root, folder))) return [];
    return readdirSync(path.join(root, folder))
      .filter((name) => name.endsWith(".tsx") && name !== HANDWRITTEN)
      .map((name) => `${folder}/${name}`)
      .filter((file) => !files.has(file));
  });
}

function main() {
  const { values } = parseArgs({ options: { check: { type: "boolean", default: false } } });
  const root = process.cwd();
  const files = buildFiles(root);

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

if (import.meta.main) main();
