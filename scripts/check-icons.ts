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

import { checkIcons, type Exception, type Problem } from "./lib/check.ts";
import { mostUsedProblems, readMostUsed } from "./lib/coverage.ts";
import { toneProblems } from "./lib/duotone.ts";
import { manifestFile, readSources, type Manifest } from "./lib/manifest.ts";
import { motionProblems } from "./lib/motion.ts";
import { DRAWN_STYLES } from "./lib/svg.ts";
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

function main() {
  const started = performance.now();
  const { values } = parseArgs({ options: { base: { type: "string" } } });
  const root = process.cwd();

  const manifestText = readFileSync(manifestFile(root), "utf8");
  const manifest = JSON.parse(manifestText) as Manifest;
  const sources = readSources(root);

  let problems = [...strayFiles(root), ...schemaProblems(root, manifest)];
  // The other rules read the records, so they need a valid manifest.
  if (!problems.some((problem) => problem.rule === "S1")) {
    problems = problems.concat(
      checkIcons({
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
        motion: motionProblems,
      })
    );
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

  const seconds = ((performance.now() - started) / 1000).toFixed(1);
  if (problems.length > 0) {
    console.error(`\n✗ ${problems.length} problem(s) in ${byFile.size} file(s), ${seconds}s`);
    console.error("  The rules are in CONTRIBUTING.md.");
    process.exit(1);
  }
  console.log(`✓ ${sources.size} icons follow the rules, ${seconds}s`);
}

main();
