// @vitest-environment node
import { readFileSync } from "node:fs";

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
      filled: <Path d="M3 3h18v18H3z" fillRule="evenodd" />,
    });
    export { Circle as CircleIcon };
    "
  `);
});

test.each([
  ["registry.json", "registry/default", "@corsair-icons/icon"],
  ["registry/native/registry.json", "registry/native", "@corsair-icons-native/icon"],
])("%s has the icons, the categories and everything", (file, folder, base) => {
  const { items } = JSON.parse(build().get(file) ?? "") as {
    items: { name: string; files: { path: string }[]; registryDependencies?: string[] }[];
  };
  expect(items.map(({ name }) => name)).toEqual([
    "icon",
    "circle",
    "ring",
    "category-layout",
    "all",
  ]);
  expect(items.at(-1)?.files.map(({ path }) => path)).toEqual([
    `${folder}/components/icons/circle.tsx`,
    `${folder}/components/icons/ring.tsx`,
  ]);
  for (const { name, registryDependencies } of items) {
    expect(registryDependencies).toEqual(name === "icon" ? undefined : [base]);
  }
});

test("it fills in what follows from the drawings, and is stable", () => {
  const { manifest } = checkInput({ ring, circle });
  for (const icon of manifest.icons) Object.assign(icon, { component: "", variants: [], hash: "" });
  const files = build(formatManifest(manifest));
  expect(files.get("icons/manifest.json")).toBe(checkInput({ ring, circle }).manifestText);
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
