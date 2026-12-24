// @vitest-environment node
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { expect, test } from "vitest";

import {
  cleanTags,
  importIcons,
  normalizeShape,
  pickName,
  solidDot,
} from "../scripts/import-icons.ts";
import { readManifest, writeManifest } from "../scripts/lib/manifest.ts";
import { CIRCLE, tempFolder } from "./icon-files.ts";

const source = (shapes: string, viewBox = "0 0 24 24") =>
  `<!-- a header -->\n<svg class="x" width="24" height="24" viewBox="${viewBox}">${shapes}</svg>`;

function setup() {
  const root = tempFolder();
  mkdirSync(path.join(root, "icons"));
  const folder = tempFolder({
    "ring.svg": source(CIRCLE),
    "round-thing.svg": source(CIRCLE),
    "dot-grid.svg": source('<circle cx="5" cy="5" r="1" /><path d="M3.123456 12h18" />'),
    "small.svg": source(CIRCLE, "0 0 16 16"),
    "nested.svg": source(`<g>${CIRCLE}</g>`),
    "notes.txt": "not an icon",
  });
  const tags = { ring: ["Circle", "circle ", "ring", "loop"], "round-thing": ["hole"] };
  const run = () => importIcons({ root, folder, tags, since: "0.1.0" });
  return { root, run };
}

test("it cleans the drawings, joins the duplicates and reports what it left out", () => {
  const { root, run } = setup();
  const report = run();

  expect(report).toMatchObject({ files: 5, icons: 2, aliases: 1, added: ["dot-grid", "ring"] });
  expect(report.duplicates).toEqual([{ name: "round-thing", sameAs: "ring" }]);
  expect(report.ignored).toEqual([
    { file: "nested.svg", reason: "<g> is not allowed" },
    { file: "small.svg", reason: "the viewBox is not 0 0 24 24" },
  ]);

  const drawing = readFileSync(path.join(root, "icons/regular/dot-grid.svg"), "utf8");
  expect(drawing).toContain('<circle cx="5" cy="5" r="1" fill="currentColor" />');
  expect(drawing).toContain('d="M3.123 12h18"');
  expect(drawing).not.toMatch(/class|<!--/);

  const ring = readManifest(root).icons.find((icon) => icon.name === "ring");
  expect(ring).toMatchObject({
    component: "Ring",
    tags: ["circle", "loop", "hole"],
    aliases: [{ name: "round-thing", deprecatedIn: null }],
    since: "0.1.0",
    source: { kind: "imported" },
  });
  // A new icon has no animation: a person makes one by hand.
  expect(ring).not.toHaveProperty("archetype");
});

test("running it again changes nothing, and keeps what a person edited", () => {
  const { root, run } = setup();
  run();
  const manifest = readManifest(root);
  const [icon] = manifest.icons;
  if (!icon) throw new Error("no icon came in");
  icon.tags = ["edited"];
  icon.categories = ["layout"];
  // An animation a person made is kept, with its parts.
  icon.archetype = "custom";
  icon.partsHash = "sha256:picked";
  writeManifest(root, manifest);
  const read = () =>
    ["icons/manifest.json", "icons/regular/ring.svg", "icons/regular/dot-grid.svg"].map((file) =>
      readFileSync(path.join(root, file), "utf8")
    );

  const before = read();
  expect(run().added).toEqual([]);
  expect(read()).toEqual(before);
});

test("an icon drawn here is never overwritten", () => {
  const { root, run } = setup();
  run();
  const manifest = readManifest(root);
  for (const icon of manifest.icons) icon.source = { kind: "original" };
  writeManifest(root, manifest);
  expect(run().ignored.map(({ file }) => file)).toEqual(
    expect.arrayContaining(["ring.svg", "dot-grid.svg"])
  );
  expect(existsSync(path.join(root, "icons/regular/round-thing.svg"))).toBe(false);
});

test("the name of a drawing is the known one, then the one with tags, then the shortest", () => {
  expect(pickName(["b", "aaa", "cc"], new Set(["aaa"]), new Set(["cc"]))).toBe("aaa");
  expect(pickName(["b", "aaa", "cc"], new Set(), new Set(["cc"]))).toBe("cc");
  expect(pickName(["bb", "aaa", "ab"], new Set(), new Set())).toBe("ab");
});

test("tags come out lowercase, without repeats, and at most fifteen", () => {
  const many = Array.from({ length: 17 }, (_, index) => `tag ${index}`);
  expect(cleanTags("arrow-up", ["Arrow Up", " North ", "north", ""]).tags).toEqual(["north"]);
  expect(cleanTags("x", many)).toEqual({ tags: many.slice(0, 15), cut: many.slice(15) });
});

test("a ring stays a ring: only dots get a fill", () => {
  const fill = (r: string) =>
    normalizeShape({ tag: "circle", attributes: { cx: "1", cy: "1", r } }).attributes.fill;
  expect(fill("1")).toBe("currentColor");
  expect(fill("1.5")).toBeUndefined();
});

test("a dot too small for bold gets a dot in its center", () => {
  const dot = (r: string) =>
    solidDot({ tag: "circle", attributes: { cx: "7.5", cy: "8", r, fill: "currentColor" } });
  expect(dot(".5").map(({ tag, attributes }) => [tag, attributes.d])).toEqual([
    ["circle", undefined],
    ["path", "M7.5 8h.01"],
  ]);
  expect(dot("1")).toHaveLength(1);
  expect(solidDot({ tag: "circle", attributes: { cx: "1", cy: "1", r: ".5" } })).toHaveLength(1);
});
