/**
 * Writes the catalog the docs site reads (corsair-web-page, `pnpm icons:sync`):
 * every icon, its drawings in each style and its movement, as JSON.
 *
 *   pnpm site:export                       dist/site/icons.json
 *   pnpm site:export --output <file>       somewhere else
 *
 * Run it on a checkout whose generated files are up to date: main always is,
 * because CI runs `pnpm icons:build --check`.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { siteCatalog } from "./lib/site.ts";

const { values } = parseArgs({
  options: { output: { type: "string", default: path.join("dist", "site", "icons.json") } },
});
const root = process.cwd();
const output = path.resolve(root, values.output);
const catalog = siteCatalog(root);

mkdirSync(path.dirname(output), { recursive: true });
writeFileSync(output, `${JSON.stringify(catalog)}\n`);
const animated = catalog.icons.filter((icon) => icon.motion !== undefined).length;
console.log(
  `✓ ${catalog.icons.length} icons, ${animated} animated, in ${path.relative(root, output)}`
);
