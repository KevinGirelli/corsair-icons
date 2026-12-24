/**
 * Writes a page that plays the animations by hand of a batch with the real
 * engine, for the design review before they are approved: each style, at 24
 * and 64 px, with the icon's trigger and in a loop, a button that stops the
 * loops and one that turns on reduced motion. With `--video`, it also records
 * a short video of the page in Chromium.
 *
 *   pnpm motion:sheet heart star bell
 *   pnpm motion:sheet heart,star --video
 *
 * The page plays a movement whether it is approved or not, and says which.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import type { BrowserType } from "playwright-core";
import { build, type Rollup } from "vite";

import { isApproved, readApprovals, type Approvals } from "./lib/approval.ts";
import {
  buildMotion,
  movementOf,
  readChoreographies,
  STYLE_NAMES,
  type Choreography,
  type EngineChoreography,
  type Trigger,
} from "./lib/choreography.ts";
import { readManifest, readSources, type IconRecord, type IconSources } from "./lib/manifest.ts";

export const OUTPUT = "dist/motion-sheet.html";
const VIDEO_FOLDER = "dist/motion-sheet-video";
const FOLDER = "registry/default/components/icons";
/** The order of the rows: the weights, then the styles with their own drawing. */
const ROWS = ["thin", "light", "regular", "bold", ...STYLE_NAMES.slice(3)];

export interface SheetIcon {
  name: string;
  component: string;
  styles: string[];
  trigger: Trigger;
  intent?: string;
  approved: "approved" | "changed" | "not approved";
  engine: EngineChoreography;
}

/** The icons of a batch, with their movement as the build would make it. Throws on a name without one. */
export function sheetIcons(
  names: readonly string[],
  records: readonly IconRecord[],
  sources: IconSources,
  choreographies: ReadonlyMap<string, Choreography>,
  approvals: Approvals
): SheetIcon[] {
  return names.map((name) => {
    const record = records.find((icon) => icon.name === name);
    if (!record) throw new Error(`there is no icon "${name}"`);
    const movement = movementOf(record, choreographies, sources);
    if (!movement) {
      throw new Error(`"${name}" has no animation by hand in icons/motion/${name}.json`);
    }
    const { choreography, drawings, base } = movement;
    const { engine, trigger } = buildMotion(choreography, drawings, base);
    return {
      name,
      component: record.component,
      styles: ROWS.filter((style) => record.variants.includes(style)),
      trigger,
      ...(choreography.intent ? { intent: choreography.intent } : {}),
      approved: isApproved(approvals, name, movement)
        ? "approved"
        : approvals.icons[name]
          ? "changed"
          : "not approved",
      engine,
    };
  });
}

/** The script of the page: React, the engine, and one animated copy of each icon. */
export function sheetEntry(root: string, icons: readonly SheetIcon[]): string {
  const file = (name: string) => JSON.stringify(path.join(root, FOLDER, `${name}.tsx`));
  const imports = icons.map(
    (icon, index) => `import { ${icon.component} as Static${index} } from ${file(icon.name)};`
  );
  const list = icons.map((icon, index) => {
    const shown = {
      name: icon.name,
      styles: icon.styles,
      trigger: icon.trigger,
      intent: icon.intent,
      approved: icon.approved,
    };
    return `{ ...${JSON.stringify(shown)}, Icon: createAnimatedIcon(Static${index}, ${JSON.stringify(icon.engine)}) }`;
  });
  return `import { createElement as h, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { createAnimatedIcon, iconLoopsPaused, setIconLoops, subscribeIconLoops } from ${file("animated/icon")};
${imports.join("\n")}

const system = matchMedia("(prefers-reduced-motion: reduce)").matches;
const reduced = new URLSearchParams(location.search).has("reduced");
// A browser cannot turn its setting on for one page: the link answers the engine's question instead.
if (reduced) {
  const real = window.matchMedia.bind(window);
  const quiet = () => {};
  window.matchMedia = (query) =>
    query.includes("prefers-reduced-motion")
      ? {
          matches: query.includes("reduce"),
          media: query,
          onchange: null,
          addEventListener: quiet,
          removeEventListener: quiet,
          addListener: quiet,
          removeListener: quiet,
          dispatchEvent: () => false,
        }
      : real(query);
}

const icons = [
${list.join(",\n")}
];

function Played({ icon, style, size, loop }) {
  const [active, setActive] = useState(false);
  const animate = loop ? "loop" : icon.trigger;
  const label = icon.name + ", " + style + ", " + size + " px, " + animate;
  const props = { variant: style, size, animate, "aria-hidden": true };
  if (animate === "active") props.active = active;
  return h(
    "button",
    {
      type: "button",
      className: "cell",
      "aria-label": label,
      "aria-pressed": animate === "active" ? active : undefined,
      onClick: animate === "active" ? () => setActive(!active) : undefined,
    },
    h(icon.Icon, props)
  );
}

function Sheet() {
  const paused = useSyncExternalStore(subscribeIconLoops, iconLoopsPaused, () => false);
  return h(
    "main",
    null,
    h(
      "header",
      null,
      h("h1", null, icons.length + " animations by hand"),
      h(
        "button",
        { type: "button", "aria-pressed": paused, onClick: () => setIconLoops(!paused) },
        "Pause animations"
      ),
      system
        ? h("span", null, "Reduced motion: on, as the system asks")
        : h(
            "a",
            { href: reduced ? "?" : "?reduced" },
            reduced ? "Reduced motion: on, turn it off" : "Reduced motion: off, turn it on"
          )
    ),
    icons.map((icon) =>
      h(
        "section",
        { key: icon.name, "data-icon": icon.name },
        h(
          "h2",
          null,
          icon.name,
          " ",
          h("span", { className: "status " + icon.approved.replace(" ", "-") }, icon.approved)
        ),
        h("p", null, "Trigger: " + icon.trigger + (icon.intent ? ". Intent: " + icon.intent : "")),
        h(
          "div",
          { className: "styles" },
          h("table",
          null,
          h(
            "thead",
            null,
            h(
              "tr",
              null,
              ["Style", icon.trigger + " 24", icon.trigger + " 64", "loop 24", "loop 64", "dark"].map(
                (title) => h("th", { key: title, scope: "col" }, title)
              )
            )
          ),
          h(
            "tbody",
            null,
            icon.styles.map((style) =>
              h(
                "tr",
                { key: style },
                h("th", { scope: "row" }, style),
                h("td", null, h(Played, { icon, style, size: 24 })),
                h("td", null, h(Played, { icon, style, size: 64 })),
                h("td", null, h(Played, { icon, style, size: 24, loop: true })),
                h("td", null, h(Played, { icon, style, size: 64, loop: true })),
                h("td", { className: "dark" }, h(Played, { icon, style, size: 24, loop: true }))
              )
            )
          )
        )
        )
      )
    )
  );
}

createRoot(document.getElementById("sheet")).render(h(Sheet));
`;
}

const STYLE = `
  body { margin: 0; padding: 24px; font: 13px/1.4 system-ui, sans-serif; color: #18181b; background: #fff; }
  header { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; }
  h1 { margin: 0; font-size: 18px; }
  section { margin-top: 28px; }
  h2 { margin: 0 0 4px; font-size: 16px; }
  .status { padding: 1px 6px; border-radius: 4px; font-size: 11px; font-weight: 500; }
  .approved { background: #dcfce7; color: #166534; }
  .changed, .not-approved { background: #fef3c7; color: #92400e; }
  table { border-collapse: collapse; }
  .styles { overflow-x: auto; }
  th, td { padding: 4px 8px; text-align: center; border-bottom: 1px solid #e4e4e7; }
  th[scope="row"] { text-align: left; font-weight: 500; }
  .cell { display: grid; place-items: center; padding: 6px; border: 0; border-radius: 6px; background: transparent; color: inherit; cursor: pointer; }
  .cell:focus-visible, header button:focus-visible, header a:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
  .dark { color: #fafafa; background: #09090b; }
`;

/** The page, with the bundled script inline: one file that opens without a server. */
export function sheetPage(script: string): string {
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Animations by hand</title>
<style>${STYLE}</style>
<div id="sheet"></div>
<script type="module">${script.replaceAll("</script", "<\\/script")}</script>
</html>
`;
}

/** Bundles the entry with React, the way an app would. */
async function bundle(root: string, entry: string): Promise<string> {
  const id = "virtual:motion-sheet";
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
        resolveId: (source) => (source === id ? `\0${id}` : undefined),
        load: (source) => (source === `\0${id}` ? entry : undefined),
      },
    ],
    build: {
      write: false,
      minify: true,
      modulePreload: false,
      rollupOptions: { input: id },
    },
  })) as Rollup.RollupOutput;
  const code = output.output.find((chunk) => chunk.type === "chunk")?.code;
  if (!code) throw new Error("the bundle is empty");
  return code;
}

/** A video of the page: the loops, then a pass over the trigger of each icon. */
async function record(root: string, page: string, icons: readonly SheetIcon[]): Promise<string> {
  let chromium: BrowserType;
  try {
    ({ chromium } = await import("playwright-core"));
  } catch {
    throw new Error("--video needs playwright-core: run `pnpm install`");
  }
  const folder = path.join(root, VIDEO_FOLDER);
  const browser = await chromium.launch().catch((error: unknown) => {
    throw new Error(
      `Chromium did not start (${String(error).split("\n")[0]}): run \`pnpm exec playwright-core install chromium\``
    );
  });
  try {
    const context = await browser.newContext({
      viewport: { width: 960, height: 720 },
      recordVideo: { dir: folder, size: { width: 960, height: 720 } },
    });
    const tab = await context.newPage();
    await tab.goto(`file://${page}`);
    await tab.waitForTimeout(2500);
    for (const icon of icons) {
      const cell = tab.locator(`[data-icon="${icon.name}"] .cell`).nth(1);
      await cell.scrollIntoViewIfNeeded();
      for (let time = 0; time < 2; time++) {
        if (icon.trigger === "hover") {
          await tab.mouse.move(0, 0);
          await cell.hover();
        } else if (icon.trigger === "focus") {
          // A key press first: focus moves an icon only when it comes from the keyboard.
          await cell.blur();
          await tab.keyboard.press("Shift");
          await cell.focus();
        } else {
          await cell.click();
        }
        await tab.waitForTimeout(Math.max(700, icon.engine.duration + 300));
      }
    }
    const video = tab.video();
    await context.close();
    if (!video) throw new Error("Chromium recorded no video");
    const file = path.join(folder, "motion-sheet.webm");
    await video.saveAs(file);
    await video.delete();
    return file;
  } finally {
    await browser.close();
  }
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { video: { type: "boolean", default: false } },
  });
  const names = positionals.flatMap((name) => name.split(",")).filter(Boolean);
  if (names.length === 0) {
    console.error("Usage: pnpm motion:sheet <icon>... [--video]");
    process.exit(1);
  }
  const root = process.cwd();
  const icons = sheetIcons(
    names,
    readManifest(root).icons,
    readSources(root),
    readChoreographies(root),
    readApprovals(root)
  );
  const page = path.join(root, OUTPUT);
  mkdirSync(path.dirname(page), { recursive: true });
  writeFileSync(page, sheetPage(await bundle(root, sheetEntry(root, icons))));
  console.log(`${icons.length} animations in ${OUTPUT}: open it in a browser`);
  if (values.video) {
    const video = await record(root, page, icons);
    console.log(`the video is in ${path.relative(root, video)}`);
  }
}

if (import.meta.main) await main();
