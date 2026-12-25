/**
 * The source format of the icons: one flat `<svg>` with shapes and nothing
 * else. Anything outside it is an error, never silently dropped, so a script or
 * a style cannot come in with a drawing.
 */
import { createHash } from "node:crypto";

import { addPath, addPoint, emptyBox, type Box } from "./path.ts";

/** Attributes each shape may have, in the order they are written. */
export const SHAPES = {
  path: ["d"],
  rect: ["x", "y", "width", "height", "rx", "ry"],
  circle: ["cx", "cy", "r"],
  ellipse: ["cx", "cy", "rx", "ry"],
  line: ["x1", "y1", "x2", "y2"],
  polyline: ["points"],
  polygon: ["points"],
} as const;

export type ShapeTag = keyof typeof SHAPES;

const PAINT = ["fill", "fill-rule", "stroke-miterlimit"];

export interface Shape {
  tag: ShapeTag;
  attributes: Record<string, string>;
}

/**
 * The styles that have a drawing of their own, one folder each. `sharp` is
 * written by `pnpm icons:build` from the regular drawing; the others by hand.
 */
export const DRAWN_STYLES = ["regular", "sharp", "filled"] as const;
export type DrawnStyle = (typeof DRAWN_STYLES)[number];

export const ROOT_ATTRIBUTES: Record<DrawnStyle, Record<string, string>> = {
  regular: root("none"),
  sharp: root("none", "square", "miter"),
  filled: root("currentColor"),
};

function root(fill: string, linecap = "round", linejoin = "round") {
  return {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill,
    stroke: "currentColor",
    "stroke-width": "2",
    "stroke-linecap": linecap,
    "stroke-linejoin": linejoin,
  };
}

export interface Drawing {
  root: Record<string, string>;
  shapes: Shape[];
}

const TAG =
  /\s*<(\/?)([a-zA-Z][\w:-]*)((?:\s+[a-zA-Z][\w:-]*\s*=\s*(?:"[^"<]*"|'[^'<]*'))*)\s*(\/?)>/y;
const ATTRIBUTE = /([a-zA-Z][\w:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

export function isShapeTag(tag: string): tag is ShapeTag {
  return Object.hasOwn(SHAPES, tag);
}

/** Reads a source file. Throws with a readable reason when it is not a flat drawing. */
export function parseSvg(source: string): Drawing {
  let position = 0;
  const next = () => {
    TAG.lastIndex = position;
    const match = TAG.exec(source);
    if (!match) {
      throw new Error(`unexpected text: "${source.slice(position, position + 40).trim()}"`);
    }
    position = TAG.lastIndex;
    const [, closing, tag = "", list = "", selfClosing] = match;
    const attributes: Record<string, string> = {};
    for (const [, name = "", double, single] of list.matchAll(ATTRIBUTE)) {
      if (name in attributes) throw new Error(`<${tag}> repeats "${name}"`);
      attributes[name] = double ?? single ?? "";
    }
    return { closing: closing === "/", tag, attributes, selfClosing: selfClosing === "/" };
  };

  const svg = next();
  if (svg.tag !== "svg" || svg.closing || svg.selfClosing) throw new Error("the root is not <svg>");

  const shapes: Shape[] = [];
  for (;;) {
    const element = next();
    if (element.closing && element.tag === "svg") break;
    const { tag, attributes } = element;
    if (!isShapeTag(tag)) throw new Error(`<${tag}> is not allowed`);
    if (element.closing) throw new Error(`</${tag}> without its opening tag`);
    const allowed: readonly string[] = [...SHAPES[tag], ...PAINT];
    for (const name of Object.keys(attributes)) {
      if (!allowed.includes(name)) throw new Error(`"${name}" is not allowed on <${tag}>`);
    }
    if (!element.selfClosing) {
      const end = next();
      if (!end.closing || end.tag !== tag) throw new Error(`<${tag}> must be empty`);
    }
    shapes.push({ tag, attributes });
  }

  if (source.slice(position).trim() !== "") throw new Error("there is text after </svg>");
  if (shapes.length === 0) throw new Error("the drawing is empty");
  return { root: svg.attributes, shapes };
}

const ESCAPES: Record<string, string> = { "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;" };
const escape = (value: string) => value.replace(/[&"<>]/g, (char) => ESCAPES[char] ?? char);

function writeAttributes(attributes: Record<string, string>) {
  return Object.entries(attributes)
    .map(([name, value]) => `${name}="${escape(value)}"`)
    .join(" ");
}

/** Attributes in a fixed order, so the same drawing always gives the same text. */
export function orderedAttributes({ tag, attributes }: Shape): [name: string, value: string][] {
  return [...SHAPES[tag], ...PAINT].flatMap((name) => {
    const value = attributes[name];
    return value === undefined ? [] : [[name, value] as [string, string]];
  });
}

/** Writes the source file of a drawing, in the one format `check-icons` accepts. */
export function writeSvg(style: DrawnStyle, shapes: Shape[]): string {
  const lines = shapes.map(
    (shape) => `  <${shape.tag} ${writeAttributes(Object.fromEntries(orderedAttributes(shape)))} />`
  );
  return `<svg ${writeAttributes(ROOT_ATTRIBUTES[style])}>\n${lines.join("\n")}\n</svg>\n`;
}

export function hashDrawings(files: string[]): string {
  const hash = createHash("sha256");
  for (const file of files) hash.update(file);
  return `sha256:${hash.digest("hex")}`;
}

const number = (value: string | undefined) => Number(value ?? 0);

/**
 * The box the drawing paints, stroke included. With round caps and joins, the
 * stroke reaches exactly half its width past the line, in every direction.
 */
export function paintedBox(shapes: Shape[], strokeWidth = 2): Box {
  const box = emptyBox();
  for (const { tag, attributes: a } of shapes) {
    switch (tag) {
      case "path":
        addPath(box, a.d ?? "");
        break;
      case "rect":
        addPoint(box, number(a.x), number(a.y));
        addPoint(box, number(a.x) + number(a.width), number(a.y) + number(a.height));
        break;
      case "circle":
      case "ellipse": {
        const rx = number(tag === "circle" ? a.r : a.rx);
        const ry = number(tag === "circle" ? a.r : a.ry);
        addPoint(box, number(a.cx) - rx, number(a.cy) - ry);
        addPoint(box, number(a.cx) + rx, number(a.cy) + ry);
        break;
      }
      case "line":
        addPoint(box, number(a.x1), number(a.y1));
        addPoint(box, number(a.x2), number(a.y2));
        break;
      case "polyline":
      case "polygon": {
        const values = (a.points ?? "")
          .trim()
          .split(/[\s,]+/)
          .map(Number);
        for (let index = 0; index + 1 < values.length; index += 2) {
          addPoint(box, values[index] ?? 0, values[index + 1] ?? 0);
        }
        break;
      }
    }
  }
  const half = strokeWidth / 2;
  return {
    minX: box.minX - half,
    minY: box.minY - half,
    maxX: box.maxX + half,
    maxY: box.maxY + half,
  };
}

/** Why the rules cannot measure a drawing, or undefined when they can. */
export function unreadable(source: string): string | undefined {
  try {
    const sides = Object.values(paintedBox(parseSvg(source).shapes));
    return sides.every(Number.isFinite) ? undefined : "it has coordinates that are not numbers";
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

/** Whether the rules can measure every drawing of an icon. */
export const allReadable = (files: Readonly<Partial<Record<string, string>>> = {}): boolean =>
  Object.values(files).every((source) => source === undefined || unreadable(source) === undefined);
