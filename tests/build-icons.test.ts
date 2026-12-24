// @vitest-environment node
import { readFileSync, rmSync } from "node:fs";
import path from "node:path";

import { Ajv } from "ajv";
import { expect, test } from "vitest";

import { buildFiles } from "../scripts/build-icons.ts";
import { CATEGORIES } from "../scripts/lib/categories.ts";
import { formatManifest } from "../scripts/lib/manifest.ts";
import { checkInput, CIRCLE, svg, tempFolder } from "./icon-files.ts";

const ring = { regular: svg(CIRCLE) };
const circle = {
  regular: svg('<rect x="3" y="3" width="18" height="18" /><circle cx="12" cy="12" r="3" />'),
  filled: svg('<path d="M3 3h18v18H3z" fill-rule="evenodd" />', "filled"),
};

function build(text = checkInput({ ring, circle }).manifestText) {
  const root = tempFolder({
    "icons/manifest.json": text,
    "icons/regular/ring.svg": ring.regular,
    "icons/regular/circle.svg": circle.regular,
    "icons/filled/circle.svg": circle.filled,
  });
  return buildFiles(root);
}

test("one component per icon and platform", () => {
  const files = build();
  expect(files.get("registry/default/components/icons/circle.tsx")).toMatchInlineSnapshot(`
    "// Generated from icons/regular/circle.svg. Edit the SVG instead.
    import { createIcon } from "@/registry/default/components/icons/icon";

    export const Circle = /* @__PURE__ */ createIcon("circle", {
      regular: (
        <>
          <rect x="3" y="3" width="18" height="18" />
          <circle cx="12" cy="12" r="3" />
        </>
      ),
      sharp: true,
      filled: <path d="M3 3h18v18H3z" fillRule="evenodd" />,
    });
    export { Circle as CircleIcon };
    "
  `);
  expect(files.get("registry/native/components/icons/circle.tsx")).toMatchInlineSnapshot(`
    "// Generated from icons/regular/circle.svg. Edit the SVG instead.
    import { Circle as SvgCircle, Path, Rect } from "react-native-svg";

    import { createIcon } from "@/registry/native/components/icons/icon";

    export const Circle = /* @__PURE__ */ createIcon("circle", {
      regular: (
        <>
          <Rect x="3" y="3" width="18" height="18" />
          <SvgCircle cx="12" cy="12" r="3" />
        </>
      ),
      sharp: true,
      filled: <Path d="M3 3h18v18H3z" fillRule="evenodd" />,
    });
    export { Circle as CircleIcon };
    "
  `);
});

test.each([
  ["registry.json", "registry/default", "@corsair-icons", true],
  // React Native gets the animated icons after a prototype on devices.
  ["registry/native/registry.json", "registry/native", "@corsair-icons-native", false],
])("%s has the icons, the categories and everything", (file, folder, namespace, animated) => {
  const { items } = JSON.parse(build().get(file) ?? "") as {
    items: {
      name: string;
      files: { path: string }[];
      registryDependencies?: string[];
      categories?: string[];
      meta?: Record<string, string>;
    }[];
  };
  const base = `${namespace}/icon`;
  expect(items.map(({ name }) => name)).toEqual([
    "icon",
    ...(animated ? ["animated-icon"] : []),
    "circle",
    "ring",
    ...(animated ? ["animated-circle", "animated-ring"] : []),
    "category-layout",
    "all",
  ]);
  expect(items.at(-1)?.files.map(({ path }) => path)).toEqual([
    `${folder}/components/icons/circle.tsx`,
    `${folder}/components/icons/ring.tsx`,
  ]);
  const engine = items.find(({ name }) => name === "animated-icon");
  expect(engine?.files.map(({ path }) => path)).toEqual(
    animated ? [`${folder}/components/icons/animated/icon.tsx`] : undefined
  );
  for (const { name, registryDependencies, categories, meta, files } of items) {
    if (name.startsWith("animated-") && name !== "animated-icon") {
      // An animated icon is a variant of the static one (spec s3).
      const icon = name.slice("animated-".length);
      expect(registryDependencies).toEqual([`${namespace}/animated-icon`, `${namespace}/${icon}`]);
      expect(categories).toEqual(["motion"]);
      expect(meta).toEqual({ variantOf: icon });
      expect(files.map(({ path }) => path)).toEqual([
        `${folder}/components/icons/animated/${icon}.tsx`,
      ]);
    } else {
      expect(registryDependencies).toEqual(name === "icon" ? undefined : [base]);
    }
  }
});

test("an animated component per icon on the web, from its record", () => {
  const files = build(
    checkInput({ ring, circle }, (records) => {
      const record = records.find(({ name }) => name === "circle");
      if (record) Object.assign(record, { archetype: "swing" });
    }).manifestText
  );
  expect(files.get("registry/default/components/icons/animated/circle.tsx")).toMatchInlineSnapshot(`
    ""use client";
    // Generated from the record of "circle" in icons/manifest.json. Edit the record instead.
    import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
    import { Circle as CircleStatic } from "@/registry/default/components/icons/circle";

    export const Circle = /* @__PURE__ */ createAnimatedIcon(CircleStatic, {
      archetype: "swing",
      origin: [12, 3],
    });
    export { Circle as CircleIcon };
    "
  `);
  expect(files.get("registry/default/components/icons/animated/ring.tsx")).toContain(
    'archetype: "pulse"'
  );
  expect([...files.keys()].some((name) => name.includes("native/components/icons/animated"))).toBe(
    false
  );
});

test("an animation by hand comes from icons/motion/<name>.json, with its trigger in the registry", () => {
  const text = checkInput({ ring, circle }, (records) => {
    const record = records.find(({ name }) => name === "circle");
    if (record) Object.assign(record, { archetype: "custom" });
  }).manifestText;
  const motion = {
    $schema: "../motion.schema.json",
    trigger: "click",
    duration: 300,
    easing: "ease-out",
    tracks: [{ parts: [1], origin: "center", frames: [{ scale: 0.5 }, {}], pose: { scale: 1.1 } }],
  };
  const root = tempFolder({
    "icons/manifest.json": text,
    "icons/regular/ring.svg": ring.regular,
    "icons/regular/circle.svg": circle.regular,
    "icons/filled/circle.svg": circle.filled,
    "icons/motion/circle.json": JSON.stringify(motion),
  });
  const files = buildFiles(root);
  expect(files.get("registry/default/components/icons/animated/circle.tsx")).toMatchInlineSnapshot(`
    ""use client";
    // Generated from icons/motion/circle.json, an animation by hand. Edit that file instead.
    import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
    import { Circle as CircleStatic } from "@/registry/default/components/icons/circle";

    export const Circle = /* @__PURE__ */ createAnimatedIcon(CircleStatic, {
      archetype: "custom",
      duration: 300,
      easing: "ease-out",
      cycle: 900,
      tracks: [
        {
          parts: [1],
          origin: "center",
          run: [
            { transform: "translate(0px, 0px) rotate(0deg) scale(0.5)", opacity: 1, offset: 0 },
            { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
          ],
          pose: { transform: "translate(0px, 0px) rotate(0deg) scale(1.1)", opacity: 1 },
        },
      ],
    });
    export { Circle as CircleIcon };
    "
  `);
  const registry = JSON.parse(files.get("registry.json") ?? "{}") as {
    items: { name: string; meta?: object; description: string }[];
  };
  const item = registry.items.find(({ name }) => name === "animated-circle");
  expect(item?.meta).toEqual({ variantOf: "circle", trigger: "click" });
  expect(item?.description).toBe(
    "Icon with its own animation, made for click. Also on hover, focus, loop or active."
  );
  expect(registry.items.find(({ name }) => name === "animated-ring")?.meta).toEqual({
    variantOf: "ring",
  });

  rmSync(path.join(root, "icons/motion/circle.json"));
  expect(() => buildFiles(root)).toThrow("has no icons/motion/circle.json");
});

test("it fills in what follows from the drawings, and is stable", () => {
  const { manifest } = checkInput({ ring, circle });
  for (const icon of manifest.icons) Object.assign(icon, { component: "", variants: [], hash: "" });
  const files = build(formatManifest(manifest));
  // Both have `sharp`: their corners are already square.
  const expected = checkInput({ ring, circle }, (records) => {
    for (const record of records) record.variants.splice(4, 0, "sharp");
  });
  expect(files.get("icons/manifest.json")).toBe(expected.manifestText);
  expect(build(files.get("icons/manifest.json"))).toEqual(files);
});

test("the manifest schema knows every category and refuses an unknown field", () => {
  const schema = JSON.parse(readFileSync("icons/manifest.schema.json", "utf8")) as object;
  expect(JSON.stringify(schema)).toContain(JSON.stringify(CATEGORIES));

  const validate = new Ajv().compile(schema);
  const { manifest } = checkInput({ ring });
  expect(validate(manifest)).toBe(true);
  const [icon] = manifest.icons;
  expect(validate({ ...manifest, icons: [{ ...icon, colour: "red" }] })).toBe(false);
});

test("sharp: a drawing when the corners change, none when they would leave the canvas", () => {
  const rounded = svg('<rect x="3" y="3" width="18" height="18" rx="2" />');
  const spike = svg('<path d="M.5 12V.5H12" />');
  const icons = { rounded: { regular: rounded }, spike: { regular: spike } };
  const root = tempFolder({
    "icons/manifest.json": checkInput(icons).manifestText,
    "icons/regular/rounded.svg": rounded,
    "icons/regular/spike.svg": spike,
    // Left from an older drawing.
    "icons/sharp/spike.svg": svg('<path d="M.5 12V.5H12" />', "sharp"),
  });
  const files = buildFiles(root);
  expect(files.get("icons/sharp/rounded.svg")).toBe(
    svg('<rect x="3" y="3" width="18" height="18" />', "sharp")
  );
  expect(files.has("icons/sharp/spike.svg")).toBe(false);
  expect(files.get("registry/default/components/icons/rounded.tsx")).toContain(
    'sharp: <rect x="3" y="3" width="18" height="18" />,'
  );
  expect(files.get("registry/default/components/icons/spike.tsx")).not.toContain("sharp");
  const manifest = JSON.parse(files.get("icons/manifest.json") ?? "") as {
    icons: { name: string; variants: string[] }[];
  };
  expect(manifest.icons.map(({ variants }) => variants.includes("sharp"))).toEqual([true, false]);
});

test("the icons without sharp are listed, and a sharp drawn by hand is kept", () => {
  const spike = svg('<path d="M.5 12V.5H12" />');
  const drawn = svg('<path d="M1 12V1h11" />', "sharp");
  const icons = { kept: { regular: spike, sharp: drawn }, spike: { regular: spike } };
  const manifest = checkInput(icons, ([kept]) => {
    if (kept) kept.generated = false;
  }).manifestText;
  const root = tempFolder({
    "icons/manifest.json": manifest,
    "icons/regular/kept.svg": spike,
    "icons/sharp/kept.svg": drawn,
    "icons/regular/spike.svg": spike,
  });
  const files = buildFiles(root);
  expect(files.get("icons/sharp/kept.svg")).toBe(drawn);
  expect(files.get("registry/default/components/icons/kept.tsx")).toContain(
    'sharp: <path d="M1 12V1h11" />,'
  );
  expect(files.get("icons/manifest.json")).toContain('"generated": false');
  expect(files.get("icons/pending.json")).toBe(
    '{\n  "sharp": [\n    { "icon": "spike", "reason": "square corners paint past the canvas, even at a miter limit of 2" }\n  ]\n}\n'
  );

  rmSync(path.join(root, "icons/sharp/kept.svg"));
  expect(() => buildFiles(root)).toThrow('"kept" says "generated": false');
});
