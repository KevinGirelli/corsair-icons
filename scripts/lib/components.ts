/** Writes the file of one icon, for the web and for React Native. */
import { componentName } from "./manifest.ts";
import type { EngineChoreography } from "./choreography.ts";
import { toneShapes } from "./duotone.ts";
import { orderedAttributes, parseSvg, type DrawnStyle, type Shape, type ShapeTag } from "./svg.ts";

const NATIVE_TAGS: Record<ShapeTag, string> = {
  path: "Path",
  rect: "Rect",
  circle: "Circle",
  ellipse: "Ellipse",
  line: "Line",
  polyline: "Polyline",
  polygon: "Polygon",
};

const camelCase = (name: string) =>
  name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());

function writeShape(shape: Shape, tag: string): string {
  const attributes = orderedAttributes(shape)
    .map(([name, value]) => ` ${camelCase(name)}="${value}"`)
    .join("");
  return `<${tag}${attributes} />`;
}

function writeDrawing(style: DrawnStyle | "tone", elements: string[] | true): string {
  if (elements === true) return `  ${style}: true,`;
  const [only] = elements;
  if (elements.length === 1 && only) return `  ${style}: ${only},`;
  const lines = elements.map((element) => `      ${element}`).join("\n");
  return `  ${style}: (\n    <>\n${lines}\n    </>\n  ),`;
}

type Sources = Partial<Record<DrawnStyle, string>>;

/** What an icon has besides its files. */
export interface ComponentOptions {
  /** It has `sharp`, even without a drawing of it. */
  sharp?: boolean;
  /** The shapes of the regular drawing that `duotone` paints behind it. */
  tone?: number[];
}

function writeComponent(
  name: string,
  sources: Sources,
  { sharp = false, tone }: ComponentOptions,
  platform: "default" | "native",
  extraImports: string[],
  tagName: (tag: ShapeTag) => string
): string {
  const component = componentName(name);
  const write = (shapes: Shape[]) => shapes.map((shape) => writeShape(shape, tagName(shape.tag)));
  const drawings = (["regular", "sharp", "filled"] as const).flatMap((style) => {
    const source = sources[style];
    // The regular shapes, with square ends and corners.
    if (style === "sharp" && source === undefined && sharp) return [writeDrawing(style, true)];
    if (source === undefined) return [];
    return [writeDrawing(style, write(parseSvg(source).shapes))];
  });
  if (tone !== undefined && sources.regular !== undefined) {
    drawings.push(writeDrawing("tone", write(toneShapes(sources.regular, tone))));
  }

  return [
    `// Generated from icons/regular/${name}.svg. Edit the SVG instead.`,
    ...extraImports,
    `import { createIcon } from "@/registry/${platform}/components/icons/icon";`,
    "",
    `export const ${component} = /* @__PURE__ */ createIcon("${name}", {`,
    ...drawings,
    "});",
    `export { ${component} as ${component}Icon };`,
    "",
  ].join("\n");
}

export function webComponent(
  name: string,
  sources: Sources,
  options: ComponentOptions = {}
): string {
  return writeComponent(name, sources, options, "default", [], (tag) => tag);
}

export function nativeComponent(
  name: string,
  sources: Sources,
  options: ComponentOptions = {}
): string {
  const component = componentName(name);
  const tags = new Set(
    Object.values(sources).flatMap((source) => parseSvg(source).shapes.map((shape) => shape.tag))
  );
  // An icon called `circle` cannot also import `Circle`.
  const local = (tag: ShapeTag) =>
    NATIVE_TAGS[tag] === component ? `Svg${NATIVE_TAGS[tag]}` : NATIVE_TAGS[tag];
  const names = [...tags]
    .map((tag) =>
      local(tag) === NATIVE_TAGS[tag] ? NATIVE_TAGS[tag] : `${NATIVE_TAGS[tag]} as ${local(tag)}`
    )
    .sort();
  const imports = [`import { ${names.join(", ")} } from "react-native-svg";`, ""];
  return writeComponent(name, sources, options, "native", imports, local);
}

/** A value as TypeScript: flat lists and objects on one line, the rest one item per line. */
function literal(value: unknown, indent: string): string {
  const flat = (item: unknown) => item === null || typeof item !== "object";
  const inner = `${indent}  `;
  if (Array.isArray(value)) {
    if (value.every(flat)) return `[${value.map((item) => literal(item, indent)).join(", ")}]`;
    return `[\n${value.map((item) => `${inner}${literal(item, inner)},`).join("\n")}\n${indent}]`;
  }
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value);
    if (entries.every(([, item]) => flat(item) || (Array.isArray(item) && item.every(flat)))) {
      return `{ ${entries.map(([key, item]) => `${key}: ${literal(item, indent)}`).join(", ")} }`;
    }
    const lines = entries.map(([key, item]) => `${inner}${key}: ${literal(item, inner)},`);
    return `{\n${lines.join("\n")}\n${indent}}`;
  }
  return JSON.stringify(value);
}

/**
 * The animated copy of an icon, for the web: the static component and its
 * movement. Its own file, so the static icon keeps costing no JavaScript.
 */
export function animatedComponent(name: string, motion: EngineChoreography): string {
  const component = componentName(name);
  const base = `${component}Static`;
  const { styles, ...shared } = motion;
  const fields = Object.entries(shared).map(([key, value]) => `${key}: ${literal(value, "  ")}`);
  // Spread, so the file also compiles beside an engine from before `styles`: TypeScript refuses
  // an unknown field it finds written in place.
  if (styles) fields.push(`...${literal({ styles }, "  ")}`);
  return [
    '"use client";',
    `// Generated from icons/motion/${name}.json, an animation by hand. Edit that file instead.`,
    'import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";',
    `import { ${component} as ${base} } from "@/registry/default/components/icons/${name}";`,
    "",
    `export const ${component} = /* @__PURE__ */ createAnimatedIcon(${base}, {`,
    ...fields.map((field) => `  ${field},`),
    "});",
    `export { ${component} as ${component}Icon };`,
    "",
  ].join("\n");
}
