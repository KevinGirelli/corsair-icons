// @vitest-environment node
import { expect, test } from "vitest";

import { readApprovals } from "../scripts/lib/approval.ts";
import { readChoreographies } from "../scripts/lib/choreography.ts";
import { readManifest, readSources } from "../scripts/lib/manifest.ts";
import { sheetEntry, sheetIcons, sheetPage } from "../scripts/motion-sheet.ts";
import { approvedFile, checkInput, CIRCLE, svg, tempFolder } from "./icon-files.ts";

const ring = { regular: svg(`${CIRCLE}<circle cx="12" cy="12" r="1" />`) };
const pop = {
  version: 2,
  intent: "the dot pops in the ring",
  trigger: "click",
  duration: 400,
  tracks: [{ parts: [1], origin: "center", frames: [{}, { scale: 1.6 }, {}] }],
};

function checkout(approved: Record<string, object>) {
  const { manifestText } = checkInput({ ring, dot: ring }, (records) => {
    for (const record of records) record.archetype = "custom";
  });
  return tempFolder({
    "icons/manifest.json": manifestText,
    "icons/regular/ring.svg": ring.regular,
    "icons/regular/dot.svg": ring.regular,
    "icons/motion/ring.json": JSON.stringify(pop),
    "icons/motion/dot.json": JSON.stringify({ ...pop, duration: 300 }),
    "icons/motion/approved.json": approvedFile(
      Object.fromEntries(
        Object.entries(approved).map(([name, motion]) => [name, { motion, drawings: ring }])
      )
    ),
  });
}

const iconsOf = (root: string, names: string[]) =>
  sheetIcons(
    names,
    readManifest(root).icons,
    readSources(root),
    readChoreographies(root),
    readApprovals(root)
  );

test("the sheet plays a movement approved or not, and says which", () => {
  const root = checkout({ ring: pop, dot: pop });
  const icons = iconsOf(root, ["ring", "dot"]);
  expect(icons.map(({ name, trigger, approved }) => [name, trigger, approved])).toEqual([
    ["ring", "click", "approved"],
    ["dot", "click", "changed"],
  ]);
  expect(icons[0]?.styles).toEqual(["thin", "light", "regular", "bold"]);
  expect(icons[0]?.intent).toBe("the dot pops in the ring");
  expect(iconsOf(checkout({}), ["ring"])[0]?.approved).toBe("not approved");
});

test("the sheet needs icons that have an animation by hand", () => {
  const root = checkout({});
  expect(() => iconsOf(root, ["bell"])).toThrow('there is no icon "bell"');
  const { manifestText } = checkInput({ ring });
  const plain = tempFolder({
    "icons/manifest.json": manifestText,
    "icons/regular/ring.svg": ring.regular,
  });
  expect(() =>
    sheetIcons(["ring"], readManifest(plain).icons, readSources(plain), readChoreographies(plain), {
      icons: {},
    })
  ).toThrow('"ring" has no animation by hand');
});

test("the script plays each icon with the real engine, and the page keeps it inline", () => {
  const root = checkout({ ring: pop });
  const entry = sheetEntry(root, iconsOf(root, ["ring"]));
  expect(entry).toContain("animated/icon.tsx");
  expect(entry).toContain("import { Ring as Static0 }");
  expect(entry).toContain("createAnimatedIcon(Static0, {");
  expect(entry).toContain("setIconLoops");
  expect(entry).toContain("prefers-reduced-motion");
  const page = sheetPage('console.log("</script>")');
  expect(page).toContain('<script type="module">console.log("<\\/script>")</script>');
  expect(page).toContain('<html lang="en">');
});
