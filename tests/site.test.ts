// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";

import { expect, test } from "vitest";

import { animatedComponent } from "../scripts/lib/components.ts";
import { siteCatalog, type SiteElement } from "../scripts/lib/site.ts";
import { approvedFile, checkInput, CIRCLE, svg, tempFolder } from "./icon-files.ts";

const ring = { regular: svg(CIRCLE) };
const box = {
  regular: svg('<rect x="3" y="3" width="18" height="18" /><path d="M8 12h8" />'),
  filled: svg('<path d="M3 3h18v18H3z" fill-rule="evenodd" />', "filled"),
};

const ringMotion = {
  trigger: "click",
  duration: 300,
  easing: "ease-out",
  tracks: [{ frames: [{}, { scale: 1.1 }, {}] }],
};

function catalog(approved = true) {
  const { manifestText } = checkInput({ box, ring }, (records) => {
    const [boxRecord, ringRecord] = records;
    if (!boxRecord || !ringRecord) throw new Error("two records");
    boxRecord.tone = [0];
    boxRecord.variants.push("duotone");
    ringRecord.variants.splice(4, 0, "sharp");
    ringRecord.archetype = "custom";
  });
  const root = tempFolder({
    "icons/manifest.json": manifestText,
    "icons/regular/box.svg": box.regular,
    "icons/filled/box.svg": box.filled,
    "icons/regular/ring.svg": ring.regular,
    "icons/motion/ring.json": JSON.stringify(ringMotion),
    ...(approved
      ? {
          "icons/motion/approved.json": approvedFile({
            ring: { motion: ringMotion, drawings: ring },
          }),
        }
      : {}),
  });
  return siteCatalog(root);
}

test("every style of an icon, as elements with the attribute names of JSX", () => {
  const [box] = catalog().icons;
  expect(box?.name).toBe("box");
  expect(box?.drawings).toEqual({
    regular: [
      ["rect", { x: "3", y: "3", width: "18", height: "18" }],
      ["path", { d: "M8 12h8" }],
    ],
    filled: [["path", { d: "M3 3h18v18H3z", fillRule: "evenodd" }]],
    tone: [["rect", { x: "3", y: "3", width: "18", height: "18" }]],
  });
  expect(box?.variants).toEqual(["thin", "light", "regular", "bold", "filled", "duotone"]);
  // No animation by hand: no movement, and no animated copy.
  expect(box).not.toHaveProperty("motion");
  expect(box?.trigger).toBeUndefined();
});

test("a sharp made from the regular drawing, and an animation by hand with its trigger", () => {
  const ring = catalog().icons[1];
  expect(ring?.drawings.sharp).toBe(true);
  expect(ring?.trigger).toBe("click");
  expect(ring?.motion).toEqual({
    duration: 300,
    easing: "ease-out",
    cycle: 900,
    tracks: [{ run: [[0], [0.5, 0, 0, 0, 1.1], [1]] }],
  });
});

test("a movement the design review has not approved does not play on the site", () => {
  const ring = catalog(false).icons[1];
  expect(ring).not.toHaveProperty("motion");
  expect(ring?.trigger).toBeUndefined();
});

test("v3 of the catalog: a file of the second format brings its intent and what the copy adds", () => {
  const spark = {
    version: 2,
    intent: "a spark pops above the ring",
    trigger: "hover",
    duration: 400,
    extras: ['<path d="M12 1v1" />'],
    tracks: [{ parts: ["x0"], frames: [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }] }],
  };
  const { manifestText } = checkInput({ ring }, (records) => {
    for (const record of records) record.archetype = "custom";
  });
  const root = tempFolder({
    "icons/manifest.json": manifestText,
    "icons/regular/ring.svg": ring.regular,
    "icons/motion/ring.json": JSON.stringify(spark),
    "icons/motion/approved.json": approvedFile({ ring: { motion: spark, drawings: ring } }),
  });
  const { schemaVersion, icons } = siteCatalog(root);
  expect(schemaVersion).toBe(3);
  expect(icons[0]?.intent).toBe("a spark pops above the ring");
  expect(icons[0]?.motion).toEqual({
    duration: 400,
    easing: "ease-out",
    cycle: 1200,
    rests: true,
    tracks: [{ parts: [1], run: [[0, 0, 0, 0, 1, 1, 0], [0.5], [1, 0, 0, 0, 1, 1, 0]] }],
    add: [["path", { d: "M12 1v1", opacity: "0" }]],
  });
});

test("an icon without an animation by hand has no movement", () => {
  const { manifestText } = checkInput({ ring }, (records) => {
    for (const record of records) delete record.archetype;
  });
  const root = tempFolder({
    "icons/manifest.json": manifestText,
    "icons/regular/ring.svg": ring.regular,
  });
  expect(siteCatalog(root).icons[0]).not.toHaveProperty("motion");
});

test("an animation by hand without its file stops the export", () => {
  const { manifestText } = checkInput({ ring }, (records) => {
    for (const record of records) record.archetype = "custom";
  });
  const root = tempFolder({
    "icons/manifest.json": manifestText,
    "icons/regular/ring.svg": ring.regular,
  });
  expect(() => siteCatalog(root)).toThrow(/"ring" says "archetype": "custom"/);
});

const ROOT = path.resolve(import.meta.dirname, "..");
const COMPONENTS = path.join(ROOT, "registry", "default", "components", "icons");

/** An element as the generated component writes it. */
const jsx = ([tag, attributes]: SiteElement) =>
  `<${tag}${Object.entries(attributes)
    .map(([name, value]) => ` ${name}="${value}"`)
    .join("")} />`;

test("the catalog of this repository is what the components draw and move", () => {
  const { icons } = siteCatalog(ROOT);
  const manifest = JSON.parse(readFileSync(path.join(ROOT, "icons", "manifest.json"), "utf8")) as {
    icons: unknown[];
  };
  expect(icons).toHaveLength(manifest.icons.length);
  const registry = JSON.parse(readFileSync(path.join(ROOT, "registry.json"), "utf8")) as {
    items: { name: string; meta?: { trigger?: string } }[];
  };
  const triggers = new Map(registry.items.map((item) => [item.name, item.meta?.trigger]));
  for (const icon of icons) {
    expect(icon.trigger, icon.name).toBe(triggers.get(`animated-${icon.name}`));
    const component = readFileSync(path.join(COMPONENTS, `${icon.name}.tsx`), "utf8");
    for (const style of ["regular", "sharp", "filled", "tone"] as const) {
      const drawing = icon.drawings[style];
      if (drawing === undefined) {
        expect(component, `${icon.name} ${style}`).not.toContain(`  ${style}:`);
      } else if (drawing === true) {
        expect(component, `${icon.name} ${style}`).toContain(`  ${style}: true,`);
      } else {
        const elements = drawing.map(jsx);
        const written =
          elements.length === 1 ? `  ${style}: ${elements[0]},` : elements.join("\n      ");
        expect(component, `${icon.name} ${style}`).toContain(written);
      }
    }
    if (icon.motion) {
      const animated = readFileSync(path.join(COMPONENTS, "animated", `${icon.name}.tsx`), "utf8");
      expect(animated, icon.name).toBe(animatedComponent(icon.name, icon.motion));
    }
  }
}, 30_000);
