/**
 * Writes the approval of animations by hand after their design review, with
 * the summary of each movement as it is now.
 *
 *   pnpm motion:approve heart star --by "Mary Read" --ref "#30"
 *   pnpm motion:approve heart,star --by "Mary Read" --ref "#30"
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { format, resolveConfig } from "prettier";

import { APPROVED_PATH, approve, readApprovals } from "./lib/approval.ts";
import { movementOf, readChoreographies, type Movement } from "./lib/choreography.ts";
import { readManifest, readSources } from "./lib/manifest.ts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { by: { type: "string", multiple: true }, ref: { type: "string" } },
});
const names = positionals.flatMap((name) => name.split(",")).filter(Boolean);
const by = (values.by ?? []).map((name) => name.trim());
const ref = values.ref?.trim();
if (names.length === 0 || by.length === 0 || by.includes("") || !ref) {
  console.error('Usage: pnpm motion:approve <icon>... --by "Name" [--by "Name"] --ref "#123"');
  process.exit(1);
}

const root = process.cwd();
const choreographies = readChoreographies(root);
const sources = readSources(root);
const records = new Map(readManifest(root).icons.map((record) => [record.name, record]));
const movements = new Map<string, Movement>();
for (const name of names) {
  const record = records.get(name);
  const movement = record && movementOf(record, choreographies, sources);
  if (!movement) {
    console.error(`✗ ${name} has no icons/motion/${name}.json, or no drawing`);
    process.exit(1);
  }
  movements.set(name, movement);
}
const file = path.join(root, APPROVED_PATH);
const ledger = JSON.stringify(approve(readApprovals(root), movements, { by, ref }));
// As `pnpm format:check` wants it, so the diff shows only what was approved.
writeFileSync(file, await format(ledger, { ...(await resolveConfig(file)), filepath: file }));
console.log(`✓ approved ${names.join(", ")} in ${APPROVED_PATH}`);
