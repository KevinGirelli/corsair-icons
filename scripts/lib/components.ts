/** Writes the file of one icon, for the web and for React Native. */
import { componentName } from "./manifest.ts";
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

function writeDrawing(style: DrawnStyle, elements: string[]): string {
  const [only] = elements;
  if (elements.length === 1 && only) return `  ${style}: ${only},`;
  const lines = elements.map((element) => `      ${element}`).join("\n");
  return `  ${style}: (\n    <>\n${lines}\n    </>\n  ),`;
}

type Sources = Partial<Record<DrawnStyle, string>>;

function writeComponent(
  name: string,
  sources: Sources,
  platform: "default" | "native",
  extraImports: string[],
  tagName: (tag: ShapeTag) => string
): string {
  const component = componentName(name);
  const drawings = (["regular", "filled"] as const).flatMap((style) => {
    const source = sources[style];
    if (source === undefined) return [];
    const elements = parseSvg(source).shapes.map((shape) => writeShape(shape, tagName(shape.tag)));
    return [writeDrawing(style, elements)];
  });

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

export function webComponent(name: string, sources: Sources): string {
  return writeComponent(name, sources, "default", [], (tag) => tag);
}

export function nativeComponent(name: string, sources: Sources): string {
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
  return writeComponent(name, sources, "native", imports, local);
}
