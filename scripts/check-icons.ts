/**
 * Checks every icon and its record against the rules in CONTRIBUTING.md.
 *
 *   pnpm icons:check                      the files in this checkout
 *   pnpm icons:check --base origin/main   also that no published name went away
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { Ajv } from "ajv";

import { APPROVED_PATH, approvalProblems, readApprovals } from "./lib/approval.ts";
import { checkAllIcons, type Exception, type Problem } from "./lib/check.ts";
import {
  MOTION_FOLDER,
  movementOf,
  readChoreographies,
  type Choreography,
} from "./lib/choreography.ts";
import { mostUsedProblems, readMostUsed } from "./lib/coverage.ts";
import { motionFindings } from "./lib/motion-findings.ts";
import { toneProblems } from "./lib/duotone.ts";
import { manifestFile, readSources, type Manifest } from "./lib/manifest.ts";
import { allReadable, DRAWN_STYLES } from "./lib/svg.ts";
import { sharpProblems, withSquareEnds } from "./lib/sharp.ts";
import { weightProblems } from "./lib/weights.ts";

const readJson = (file: string): unknown => JSON.parse(readFileSync(file, "utf8"));

/** Files and folders under `icons/` that nothing would read. */
function strayFiles(root: string): Problem[] {
  const folder = path.join(root, "icons");
  const known = [
    "manifest.json",
    "manifest.schema.json",
    "exceptions.json",
    "pending.json",
    "most-used.json",
    "motion.schema.json",
    "approved.schema.json",
    "motion",
    ...DRAWN_STYLES,
  ];
  const stray = readdirSync(folder)
    .filter((name) => !known.includes(name) && name !== ".DS_Store")
    .map((name) => ({ file: `icons/${name}`, message: "is not a known file or style" }));
  for (const style of DRAWN_STYLES) {
    if (!existsSync(path.join(folder, style))) continue;
    for (const name of readdirSync(path.join(folder, style))) {
      if (name.endsWith(".svg") || name === ".DS_Store") continue;
      stray.push({ file: `icons/${style}/${name}`, message: "is not an SVG" });
    }
  }
  if (existsSync(path.join(root, MOTION_FOLDER))) {
    for (const name of readdirSync(path.join(root, MOTION_FOLDER))) {
      if (name.endsWith(".json") || name === ".DS_Store") continue;
      stray.push({ file: `${MOTION_FOLDER}/${name}`, message: "is not a JSON file" });
    }
  }
  return stray.map((problem) => ({ ...problem, rule: "M1" }));
}

function schemaProblems(root: string, manifest: unknown): Problem[] {
  const schema = readJson(path.join(root, "icons", "manifest.schema.json")) as object;
  const validate = new Ajv({ allErrors: true }).compile(schema);
  if (validate(manifest)) return [];
  const { icons } = manifest as { icons?: { name?: string }[] };
  return (validate.errors ?? []).map(({ instancePath, message, params }) => {
    const index = /^\/icons\/(\d+)/.exec(instancePath)?.[1];
    const name = index === undefined ? undefined : icons?.[Number(index)]?.name;
    const where = name ? instancePath.replace(`/icons/${index}`, name) : instancePath || "root";
    return {
      file: "icons/manifest.json",
      rule: "S1",
      message: `${where} ${message ?? "is not valid"} ${JSON.stringify(params)}`,
    };
  });
}

/** The format of each animation by hand; its rules need a valid file. */
function choreographySchemaProblems(
  root: string,
  choreographies: Map<string, Choreography>
): Problem[] {
  const schema = readJson(path.join(root, "icons", "motion.schema.json")) as object;
  const validate = new Ajv({ allErrors: true }).compile(schema);
  return [...choreographies].flatMap(([name, choreography]) => {
    if (validate(choreography)) return [];
    return (validate.errors ?? []).map(({ instancePath, message, params }) => ({
      file: `${MOTION_FOLDER}/${name}.json`,
      rule: "S1",
      message: `${instancePath || "root"} ${message ?? "is not valid"} ${JSON.stringify(params)}`,
    }));
  });
}

function baseManifest(root: string, ref: string): Manifest | undefined {
  // Throws on an unknown ref, so a typo does not turn the rule off.
  execFileSync("git", ["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], { cwd: root });
  try {
    const text = execFileSync("git", ["show", `${ref}:icons/manifest.json`], {
      cwd: root,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
      stdio: ["ignore", "pipe", "ignore"],
    });
    return JSON.parse(text) as Manifest;
  } catch {
    return undefined;
  }
}

/** The format of the approval ledger; A6 needs a valid one. */
function approvalSchemaProblems(root: string): Problem[] {
  const file = path.join(root, APPROVED_PATH);
  if (!existsSync(file)) return [];
  const schema = readJson(path.join(root, "icons", "approved.schema.json")) as object;
  const validate = new Ajv({ allErrors: true }).compile(schema);
  let ledger: unknown;
  try {
    ledger = readJson(file);
  } catch (error) {
    return [{ file: APPROVED_PATH, rule: "S1", message: `is not JSON: ${String(error)}` }];
  }
  if (validate(ledger)) return [];
  return (validate.errors ?? []).map(({ instancePath, message, params }) => ({
    file: APPROVED_PATH,
    rule: "S1",
    message: `${instancePath || "root"} ${message ?? "is not valid"} ${JSON.stringify(params)}`,
  }));
}

async function main() {
  const started = performance.now();
  const { values } = parseArgs({ options: { base: { type: "string" } } });
  const root = process.cwd();

  const manifestText = readFileSync(manifestFile(root), "utf8");
  const manifest = JSON.parse(manifestText) as Manifest;
  const sources = readSources(root);
  const broken = new Map<string, string>();
  const choreographies = readChoreographies(root, broken);

  const invalidFiles = [
    ...[...broken].map(([name, reason]) => ({
      file: `${MOTION_FOLDER}/${name}.json`,
      rule: "S1",
      message: reason,
    })),
    ...choreographySchemaProblems(root, choreographies),
  ];
  // An animation in a format the rules cannot read only skips the rules of its icon.
  const invalid = new Set(invalidFiles.map(({ file }) => path.basename(file, ".json")));
  let problems = [...strayFiles(root), ...schemaProblems(root, manifest)];
  let alike: string[][] = [];
  // The other rules read the records, so they need a valid manifest.
  const validManifest = problems.length === 0 || !problems.some(({ rule }) => rule === "S1");
  problems = problems.concat(invalidFiles);
  if (validManifest) {
    const motion = await motionFindings(root, manifest.icons, sources, choreographies, invalid);
    alike = motion.alike;
    problems = problems.concat(
      await checkAllIcons({
        manifest,
        manifestText,
        sources,
        exceptions: readJson(path.join(root, "icons", "exceptions.json")) as Exception[],
        hasLicenses: existsSync(path.join(root, "LICENSES")),
        base: values.base ? baseManifest(root, values.base) : undefined,
        weights: weightProblems,
        sharp: sharpProblems,
        squareEnds: withSquareEnds,
        tone: toneProblems,
        motion: (record) => motion.findings.get(record.name),
      })
    );
    const names = new Set(manifest.icons.map((icon) => icon.name));
    for (const name of choreographies.keys()) {
      if (names.has(name)) continue;
      problems.push({
        file: `${MOTION_FOLDER}/${name}.json`,
        rule: "A1",
        message: `moves "${name}", which is not in the manifest`,
      });
    }
    const records = new Map(manifest.icons.map((icon) => [icon.name, icon]));
    const ledgerProblems = approvalSchemaProblems(root);
    problems = problems.concat(ledgerProblems);
    if (ledgerProblems.length === 0) {
      const movements = new Map(
        [...choreographies.keys(), ...broken.keys()].map((name) => {
          const base = choreographies.get(name)?.base;
          // Its own problem comes first: S1 for a file, G5 for a drawing.
          const unread = [name, ...(base ? [base] : [])].some(
            (icon) => invalid.has(icon) || !allReadable(sources.get(icon))
          );
          const record = records.get(name);
          return [
            name,
            unread || !record ? undefined : movementOf(record, choreographies, sources),
          ];
        })
      );
      problems = problems.concat(approvalProblems(readApprovals(root), movements));
    }
    const mostUsed = readMostUsed(root);
    if (mostUsed) problems = problems.concat(mostUsedProblems(mostUsed, manifest));
  }

  const byFile = new Map<string, Problem[]>();
  for (const problem of problems) {
    byFile.set(problem.file, [...(byFile.get(problem.file) ?? []), problem]);
  }
  for (const [file, list] of byFile) {
    console.error(`\n${file}`);
    for (const { rule, message } of list) console.error(`  ${rule.padEnd(4)}${message}`);
  }

  for (const names of alike) {
    console.warn(
      `! ${names.join(", ")} move the same way: an icon's movement says what it is (A10, a warning)`
    );
  }

  const seconds = ((performance.now() - started) / 1000).toFixed(1);
  if (problems.length > 0) {
    console.error(`\n✗ ${problems.length} problem(s) in ${byFile.size} file(s), ${seconds}s`);
    console.error("  The rules are in CONTRIBUTING.md.");
    process.exit(1);
  }
  console.log(`✓ ${sources.size} icons follow the rules, ${seconds}s`);
}

await main();
