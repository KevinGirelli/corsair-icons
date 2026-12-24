/**
 * Writes a page with the icons at the sizes people use, on light and on dark,
 * to review the drawings by eye before a pull request.
 *
 *   pnpm icons:sheet                              every icon, regular
 *   pnpm icons:sheet --category weather           one category
 *   pnpm icons:sheet --icons bell,user-plus       these icons
 *   pnpm icons:sheet --variants thin,regular      one row per style, to compare
 *
 * Icons that have none of the styles are left out.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { CATEGORIES } from "./lib/categories.ts";
import { readManifest, type IconRecord } from "./lib/manifest.ts";
import { loadIcons, type Draw } from "./lib/render.ts";

const SIZES = [32, 24, 16];
const OUTPUT = "dist/icon-sheet.html";

const STYLE = `
  body { margin: 0; padding: 24px; font: 13px/1.4 system-ui, sans-serif; color: #18181b; background: #fff; }
  h2 { margin: 32px 0 12px; font-size: 16px; }
  ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(124px, 1fr)); gap: 8px; margin: 0; padding: 0; list-style: none; }
  li { border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden; }
  .row { display: flex; align-items: center; justify-content: space-evenly; height: 40px; }
  .dark { color: #fafafa; background: #09090b; }
  .name { padding: 4px 6px; font-size: 11px; text-align: center; overflow-wrap: anywhere; }
`;

function cell(icon: IconRecord, draw: Draw, variants: string[]): string {
  const rows = ["light", "dark"].flatMap((theme) =>
    variants
      .filter((variant) => icon.variants.includes(variant))
      .map((variant) => {
        const drawings = SIZES.map((size) => draw({ size, variant })).join("");
        return `<div class="row ${theme}">${drawings}</div>`;
      })
  );
  return `<li>${rows.join("")}<div class="name">${icon.name}</div></li>`;
}

/** The page, with one section per main category. */
export function sheetPage(
  icons: IconRecord[],
  draws: Map<string, Draw>,
  variants: string[]
): string {
  const sections = CATEGORIES.flatMap((category) => {
    const cells = icons
      .filter((icon) => icon.categories[0] === category)
      .map((icon) => {
        const draw = draws.get(icon.name);
        if (!draw) throw new Error(`"${icon.name}" was not loaded`);
        return cell(icon, draw, variants);
      });
    if (cells.length === 0) return [];
    return [`<h2>${category} (${cells.length})</h2>\n<ul>\n${cells.join("\n")}\n</ul>`];
  });
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Icon sheet: ${variants.join(", ")}</title>
<style>${STYLE}</style>
<h1>${icons.length} icons: ${variants.join(", ")}</h1>
${sections.join("\n")}
</html>
`;
}

/** The icons a page shows. Throws on a name that does not exist. */
export function pickIcons(
  icons: IconRecord[],
  filter: { category?: string | undefined; names?: string[] | undefined; variants: string[] }
): IconRecord[] {
  const { category, names, variants } = filter;
  if (category !== undefined && !CATEGORIES.some((known) => known === category)) {
    throw new Error(`there is no category "${category}"`);
  }
  const unknown = names?.find((name) => !icons.some((icon) => icon.name === name));
  if (unknown !== undefined) throw new Error(`there is no icon "${unknown}"`);
  return icons.filter(
    (icon) =>
      (category === undefined || icon.categories[0] === category) &&
      (names === undefined || names.includes(icon.name)) &&
      variants.some((variant) => icon.variants.includes(variant))
  );
}

async function main() {
  const { values } = parseArgs({
    options: {
      category: { type: "string" },
      icons: { type: "string" },
      variants: { type: "string", default: "regular" },
    },
  });
  const root = process.cwd();
  const variants = values.variants.split(",");
  const icons = pickIcons(readManifest(root).icons, {
    category: values.category,
    names: values.icons?.split(","),
    variants,
  });
  if (icons.length === 0) throw new Error("no icon matches");

  const page = sheetPage(icons, await loadIcons(root, icons), variants);
  mkdirSync(path.join(root, path.dirname(OUTPUT)), { recursive: true });
  writeFileSync(path.join(root, OUTPUT), page);
  console.log(`${icons.length} icons in ${OUTPUT}: open it in a browser`);
}

if (import.meta.main) await main();
