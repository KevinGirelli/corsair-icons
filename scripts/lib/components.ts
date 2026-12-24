/** Writes the file of one icon, for the web and for React Native. */
import { componentName } from "./manifest.ts";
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
