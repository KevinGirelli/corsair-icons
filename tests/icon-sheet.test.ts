// @vitest-environment node
import { expect, test } from "vitest";

import { pickIcons, sheetPage } from "../scripts/icon-sheet.ts";
import { readManifest } from "../scripts/lib/manifest.ts";
import { loadIcons } from "../scripts/lib/render.ts";

const { icons } = readManifest(process.cwd());
const names = (picked: typeof icons) => picked.map((icon) => icon.name);

test("the filters pick icons by name, by main category and by style", () => {
  expect(names(pickIcons(icons, { names: ["user", "bell"], variants: ["regular"] }))).toEqual([
    "bell",
    "user",
  ]);
  const weather = pickIcons(icons, { category: "weather", variants: ["regular"] });
  expect(names(weather)).toContain("sun");
  expect(weather.every((icon) => icon.categories[0] === "weather")).toBe(true);
  expect(pickIcons(icons, { names: ["sun"], variants: ["missing"] })).toEqual([]);
});

test("a name or a category that does not exist is an error", () => {
  expect(() => pickIcons(icons, { names: ["nope"], variants: ["regular"] })).toThrow('"nope"');
  expect(() => pickIcons(icons, { category: "nope", variants: ["regular"] })).toThrow('"nope"');
});

test("the page draws each style at each size, on light and on dark", async () => {
  const picked = pickIcons(icons, { names: ["bell"], variants: ["regular"] });
  const page = sheetPage(picked, await loadIcons(process.cwd(), picked), ["regular", "bold"]);
  // Three sizes, two styles and two backgrounds.
  expect(page.match(/data-icon="bell"/g)).toHaveLength(12);
  expect(page.match(/width="16" height="16"/g)).toHaveLength(4);
  expect(page.match(/stroke-width="2.5"/g)).toHaveLength(6);
  expect(page).toContain("status (1)");
});
