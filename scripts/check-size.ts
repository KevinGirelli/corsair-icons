/**
 * Measures what the icons add to an app, minified and gzipped, without React,
 * and fails above the budget. It also shows that a bundler drops the icons an
 * app does not use: one icon imported from a file with all of them has to cost
 * the same as one imported directly. registry.json has a budget too: the shadcn
 * CLI downloads it to list and search the icons.
 *
 *   pnpm size
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

import { build, type Rollup } from "vite";

import { isApproved, readApprovals } from "./lib/approval.ts";
import { buildMotion, movementOf, readChoreographies } from "./lib/choreography.ts";
import { readManifest, readSources } from "./lib/manifest.ts";
import { motionBytes, QUALITY } from "./lib/quality.ts";

const root = process.cwd();
const FOLDER = path.join(root, "registry/default/components/icons");

/** The icons that corsair-ui uses: a realistic set for one app. */
const CORSAIR_UI =
  "arrow-down arrow-right arrow-up badge-check calendar chart-column check chevron-down chevron-left chevron-right chevron-up chevrons-up-down circle circle-alert circle-check clock command copy download ellipsis eye eye-off file folder gauge grip-vertical heart house inbox layers life-buoy link loader-circle mail menu minus panel-left pause play plus puzzle search settings share shield-check sparkles star trending-down trending-up upload users x zap".split(
    " "
  );

const manifest = readManifest(root);
const components = new Map(manifest.icons.map((icon) => [icon.name, icon.component]));

const exportLine = (name: string) => {
  const component = components.get(name);
  if (!component) throw new Error(`"${name}" is not in the manifest`);
  return `export { ${component} } from "${FOLDER}/${name}.tsx";`;
};

const ENTRY = "virtual:entry";

/** Bundles a module with this text the way an app would. Returns its gzip size in bytes. */
async function bundle(entry: string, modules: Record<string, string> = {}): Promise<number> {
  const virtual: Record<string, string> = { ...modules, [ENTRY]: entry };
  const output = (await build({
    root,
    configFile: false,
    logLevel: "silent",
    mode: "production",
    resolve: { alias: { "@": root } },
    define: { "process.env.NODE_ENV": '"production"' },
    plugins: [
      {
        name: "virtual",
        resolveId: (id) => (id in virtual ? `\0${id}` : undefined),
        load: (id) => virtual[id.slice(1)],
      },
    ],
    build: {
      write: false,
      minify: true,
      modulePreload: false,
      // Not the library mode: it keeps the whitespace.
      rollupOptions: { input: ENTRY, external: [/^react/], preserveEntrySignatures: "strict" },
    },
  })) as Rollup.RollupOutput;
  const { code } = output.output[0];
  if (!code) throw new Error("the bundle is empty");
  return gzipSync(code).length;
}

const everything = { "virtual:all": [...components.keys()].map(exportLine).join("\n") };
const base = await bundle(`export { createIcon } from "${FOLDER}/icon.tsx";`);
const one = await bundle(exportLine("bell"));
const engine = await bundle(`export { createAnimatedIcon } from "${FOLDER}/animated/icon.tsx";`);
const moving = await bundle(`export { Check } from "${FOLDER}/animated/check.tsx";`);
const shaken = await bundle('export { Bell } from "virtual:all";', everything);
const set = await bundle(CORSAIR_UI.map(exportLine).join("\n"));
const all = await bundle('export * from "virtual:all";', everything);
const registry = gzipSync(readFileSync(path.join(root, "registry.json"))).length;

/** The heaviest movement the build makes an animated copy of: A7 checks each one. */
const sources = readSources(root);
const choreographies = readChoreographies(root);
const approvals = readApprovals(root);
let heaviest = { name: "none", bytes: 0 };
for (const record of readManifest(root).icons) {
  const { name } = record;
  const movement = movementOf(record, choreographies, sources);
  if (!movement || !isApproved(approvals, name, movement)) continue;
  const { engine } = buildMotion(movement.choreography, movement.drawings, movement.base);
  // A7 measures the movement of its own of a style apart from the one of the icon.
  const { styles = {}, ...shared } = engine;
  const { duration, easing, cycle } = engine;
  const movements = [
    shared,
    ...Object.values(styles).flatMap((own) => (own ? [{ duration, easing, cycle, ...own }] : [])),
  ];
  const bytes = Math.max(...movements.map(motionBytes));
  if (bytes > heaviest.bytes) heaviest = { name, bytes };
}

const rows: [label: string, bytes: number, limit?: number][] = [
  ["icon.tsx, shared by every icon", base, 700],
  ["one icon", one],
  ["one icon out of a file with all", shaken, one],
  // Only apps with an animated icon pay it. The room is for springs, stagger,
  // extras and the pause API on top of the frames.
  ["animated/icon.tsx, motion engine", engine, 3_750],
  // The engine, the static icon and its frames.
  ["one animated icon, with the engine", moving, 4_750],
  // Plano v2: the frames, extras and pieces of one icon.
  [`the largest movement (${heaviest.name})`, heaviest.bytes, QUALITY.bytes],
  [`the ${CORSAIR_UI.length} icons of corsair-ui`, set, 5_000],
  // About 15% above today: room for new icons, not for a style or a new field.
  // Raised from 120 KB with `sharp`, which made it 130.5 KB.
  [`all ${components.size} icons`, all, 150_000],
  // 97.5 KB before the animated icons, 141.9 KB with an item for every icon,
  // 98.9 KB with only the 49 animations by hand. The room is for the ones to
  // come: each item needs its title, `meta.variantOf` and the `motion` category (spec s3).
  ["registry.json", registry, 160_000],
];

let failed = false;
for (const [label, bytes, limit] of rows) {
  const over = limit !== undefined && bytes > limit;
  failed ||= over;
  const size = `${(bytes / 1000).toFixed(2)} KB`.padStart(10);
  const note = limit === undefined ? "" : `  limit ${(limit / 1000).toFixed(2)} KB`;
  console.log(`${over ? "✗" : " "} ${label.padEnd(34)}${size}${note}`);
}
if (failed) process.exitCode = 1;
