/**
 * The rules an icon has to follow. CONTRIBUTING.md explains them; the IDs here
 * are the ones written there and in `icons/exceptions.json`.
 */
import { CATEGORIES } from "./categories.ts";
import { settled } from "./ink.ts";
import {
  byName,
  derivedFields,
  formatManifest,
  type IconRecord,
  type IconSources,
  type Manifest,
} from "./manifest.ts";
import type { Box } from "./path.ts";
import {
  allReadable,
  DRAWN_STYLES,
  paintedBox,
  parseSvg,
  ROOT_ATTRIBUTES,
  writeSvg,
  type Drawing,
  type DrawnStyle,
} from "./svg.ts";

export interface Problem {
  file: string;
  rule: string;
  message: string;
}

export interface Exception {
  icon: string;
  rule: string;
  reason: string;
}

/**
 * Rules a drawing may break with a reason. The others have no exceptions. The
 * quality rules of the movement take them for the animations approved before
 * the motion guide, until they are redone.
 */
export const EXCEPTIONAL_RULES = [
  "G2",
  "G9",
  "G10",
  "N5",
  "W1",
  "W2",
  "W3",
  "W4",
  "A7",
  "A8",
  "A10",
  "A11",
];

/** They stop the check of a movement before its quality is measured. */
const MOTION_LIMITS = ["A1", "A2", "A3", "A4", "A5"];

const MAX_ELEMENTS = 12;
const MIN_SIDE = 14;
/** Room for rounding in the measured box. */
const TOLERANCE = 0.05;
const SAFE_AREA = { min: 1, max: 23 };
/** How far `filled` may paint from where `regular` paints (F1). */
const FILLED_DRIFT = 0.5;
/** `sharp` is not here: its mitred corners are measured by drawing it, in sharp.ts. */
const HARD_LIMIT: Partial<Record<DrawnStyle, { min: number; max: number }>> = {
  regular: { min: 0.5, max: 23.5 },
  filled: { min: 0, max: 24 },
};

/** Styles and animation are props, so they never go in a name. */
const STYLE_WORDS = ["filled", "fill", "solid", "duotone", "rounded", "sharp", "animated"];
/** These are fine alone (`bold` is the text tool) but not after another word. */
const STYLE_SUFFIXES = ["thin", "light", "regular", "bold"];

// `approved` would be the motion file of the approval ledger.
const RESERVED_NAMES = ["icon", "all", "approved"];
const RESERVED_PREFIXES = ["category-", "animated-"];

const svgFile = (style: DrawnStyle, name: string) => `icons/${style}/${name}.svg`;
const MANIFEST = "icons/manifest.json";
const EXCEPTIONS = "icons/exceptions.json";

type Report = (rule: string, message: string) => void;

function checkDrawing(style: DrawnStyle, source: string, report: Report) {
  if (/<!--|<\?|<!/.test(source)) report("G11", "has a comment or a declaration");

  let drawing: Drawing;
  try {
    drawing = parseSvg(source.replace(/<!--[\s\S]*?-->/g, ""));
  } catch (error) {
    report("G5", `is not a flat drawing: ${(error as Error).message}`);
    return;
  }

  const { root, shapes } = drawing;
  const expected = ROOT_ATTRIBUTES[style];
  for (const name of new Set([...Object.keys(expected), ...Object.keys(root)])) {
    if (root[name] === expected[name]) continue;
    const rule = name === "viewBox" || name === "width" || name === "height" ? "G1" : "G4";
    const wanted = expected[name] === undefined ? "remove it" : `use "${expected[name]}"`;
    report(rule, `<svg> has ${name}="${root[name] ?? ""}": ${wanted}`);
  }

  for (const { tag, attributes } of shapes) {
    const { fill } = attributes;
    const allowed = style === "filled" ? ["currentColor", "none"] : ["currentColor"];
    if (fill !== undefined && !allowed.includes(fill)) {
      report("G6", `<${tag}> has fill="${fill}": use ${allowed.join(" or ")}`);
    }
    if (tag === "circle" && Number(attributes.r) <= 1 && style === "regular" && !fill) {
      report("G7", `a circle with r="${attributes.r}" needs fill="currentColor"`);
    }
    for (const [name, value] of Object.entries(attributes)) {
      if (/\.\d{4,}/.test(value)) report("G8", `${name} has more than 3 decimal places`);
    }
    const limit = attributes["stroke-miterlimit"];
    if (limit !== undefined && (style !== "sharp" || limit !== "2")) {
      report("G4", `<${tag}> has stroke-miterlimit="${limit}": only sharp takes it, as 2`);
    }
  }

  if (shapes.length > MAX_ELEMENTS) {
    report("G9", `has ${shapes.length} elements; the limit is ${MAX_ELEMENTS}`);
  }

  let box;
  try {
    box = paintedBox(shapes);
  } catch (error) {
    report("G5", (error as Error).message);
    return;
  }
  const sides = [box.minX, box.minY, box.maxX, box.maxY];
  if (!sides.every(Number.isFinite)) {
    report("G5", "has coordinates that are not numbers");
    return;
  }
  const lowest = Math.min(box.minX, box.minY);
  const highest = Math.max(box.maxX, box.maxY);
  const reach = `paints from ${lowest.toFixed(2)} to ${highest.toFixed(2)}`;
  const outside = ({ min, max }: { min: number; max: number }) =>
    lowest < min - TOLERANCE || highest > max + TOLERANCE;

  const limit = HARD_LIMIT[style];
  if (limit && outside(limit)) {
    report("G3", `${reach}; the hard limit is ${limit.min} to ${limit.max}`);
  } else if (style === "regular" && outside(SAFE_AREA)) {
    report("G2", `${reach}; the safe area is ${SAFE_AREA.min} to ${SAFE_AREA.max}`);
  }

  const side = Math.max(box.maxX - box.minX, box.maxY - box.minY);
  if (side < MIN_SIDE - TOLERANCE) {
    report("G10", `is ${side.toFixed(2)} on its larger side; the minimum is ${MIN_SIDE}`);
  }

  if (source !== writeSvg(style, shapes)) {
    report("G0", "is not in the standard format: run `pnpm icons:build`");
  }
}

/** `filled` covers the same box as `regular`, so a toggle does not move the icon. */
function checkFilled(regular: string, filled: string, report: Report) {
  const [a, b] = [regular, filled].map((source) => paintedBox(parseSvg(source).shapes)) as [
    Box,
    Box,
  ];
  const sides = ["minX", "minY", "maxX", "maxY"] as const;
  const drift = Math.max(...sides.map((side) => Math.abs(a[side] - b[side])));
  if (drift > FILLED_DRIFT + TOLERANCE) {
    const show = (box: Box) => sides.map((side) => box[side].toFixed(2)).join(" ");
    report("F1", `paints ${show(b)} and regular paints ${show(a)}: keep it within ${FILLED_DRIFT}`);
  }
}

function checkName(name: string, report: Report) {
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) report("N1", "the name is not kebab-case");
  if (
    RESERVED_NAMES.includes(name) ||
    RESERVED_PREFIXES.some((prefix) => name.startsWith(prefix))
  ) {
    report("N9", "the name is reserved for the registry");
  }
  const words = name.split("-");
  const last = words.length > 1 ? (words.at(-1) ?? "") : "";
  const style = words.find((word) => STYLE_WORDS.includes(word));
  const word = style ?? (STYLE_SUFFIXES.includes(last) ? last : undefined);
  if (word) report("N5", `"${word}" is a style or an animation: those are props, not names`);
}

function checkRecord(icon: IconRecord, report: Report) {
  const own = icon.name.replaceAll("-", " ");
  for (const tag of icon.tags) {
    if (tag !== tag.trim().toLowerCase()) report("T1", `tag "${tag}" is not lowercase`);
    if (tag.replaceAll("-", " ") === own) report("T1", `tag "${tag}" repeats the name`);
  }
  for (const category of icon.categories) {
    if (!CATEGORIES.includes(category)) report("T2", `category "${category}" does not exist`);
  }
}

export interface CheckInput {
  manifest: Manifest;
  /** The text on disk, to check its order and format. */
  manifestText: string;
  sources: IconSources;
  exceptions: Exception[];
  hasLicenses: boolean;
  /** The manifest of the branch this one merges into. */
  base?: Manifest;
  /** Where the regular drawing changes shape in another weight (W1 to W3). */
  weights?: (regular: string) => { rule: string; message: string }[];
  /** Where the `sharp` drawing paints past the canvas (G3) or changes shape (W4). */
  sharp?: (regular: string, sharp: string) => { rule: string; message: string }[];
  /** Where the `tone` of an icon points at shapes `duotone` cannot paint (D1 to D3). */
  tone?: (regular: string, tone: number[]) => { rule: string; message: string }[];
  /** The regular drawing as `sharp` draws it when the icon has no file of it. */
  squareEnds?: (regular: string) => string;
  /**
   * Where the movement of an icon breaks a rule (A1 to A5, then A7 to A12).
   * Undefined when its file could not be read.
   */
  motion?: (record: IconRecord, regular: string) => { rule: string; message: string }[] | undefined;
}

/** The rules, one icon at a time: it stops before each, so the caller can free what was drawn. */
function* iconSteps(input: CheckInput): Generator<undefined, Problem[]> {
  const { manifest, sources, exceptions } = input;
  const problems: Problem[] = [];
  const used = new Set<Exception>();
  /** Icons whose movement was not measured: nothing says their exceptions are not needed. */
  const unmeasured = new Set<string>();
  /** Icons with a drawing that cannot be read: only G5 speaks of them, and their exceptions stay. */
  const unread = new Set<string>();

  const reporter = (file: string, icon: string): Report => {
    return (rule, message) => {
      const exception = exceptions.find((entry) => entry.icon === icon && entry.rule === rule);
      if (exception && EXCEPTIONAL_RULES.includes(rule)) used.add(exception);
      else problems.push({ file, rule, message });
    };
  };

  const records = new Map<string, IconRecord>();
  for (const icon of manifest.icons) {
    const report = reporter(MANIFEST, icon.name);
    if (records.has(icon.name)) report("N6", `"${icon.name}" is there twice`);
    records.set(icon.name, icon);
    checkRecord(icon, (rule, message) => report(rule, `${icon.name}: ${message}`));
  }

  const drawings = new Map<string, string>();
  for (const [name, files] of sources) {
    yield;
    for (const style of DRAWN_STYLES) {
      const source = files[style];
      if (source !== undefined) checkDrawing(style, source, reporter(svgFile(style, name), name));
    }

    if (!allReadable(files)) unread.add(name);
    const measurable = !unread.has(name);

    const { regular } = files;
    const record = records.get(name);
    const report = reporter(svgFile(regular === undefined ? "filled" : "regular", name), name);
    checkName(name, report);
    if (regular === undefined) {
      report("M1", `has no icons/regular/${name}.svg`);
    } else {
      const twin = drawings.get(regular);
      if (twin) report("N7", `is the same drawing as "${twin}": make it an alias`);
      else drawings.set(regular, name);
      if (measurable) {
        for (const { rule, message } of input.weights?.(regular) ?? []) report(rule, message);
      }
      if (measurable && files.filled !== undefined) {
        checkFilled(regular, files.filled, reporter(svgFile("filled", name), name));
      }
    }
    if (!record) {
      report("M1", `has no record in ${MANIFEST}`);
      continue;
    }
    if (record.generated === false && files.sharp === undefined) {
      report("M1", `says "generated": false and has no icons/sharp/${name}.svg`);
    }
    // Without a file, the record says whether the icon has `sharp`; `pnpm icons:build --check` checks it.
    const sharp = files.sharp !== undefined || record.variants.includes("sharp");
    const sharpSource = !measurable
      ? undefined
      : (files.sharp ?? (sharp && regular !== undefined ? input.squareEnds?.(regular) : undefined));
    if (regular !== undefined && sharpSource !== undefined) {
      const sharpReport = reporter(svgFile(files.sharp ? "sharp" : "regular", name), name);
      for (const { rule, message } of input.sharp?.(regular, sharpSource) ?? []) {
        sharpReport(rule, message);
      }
    }
    if (measurable && record.tone !== undefined && regular !== undefined) {
      const toneReport = reporter(MANIFEST, name);
      for (const { rule, message } of input.tone?.(regular, record.tone) ?? []) {
        toneReport(rule, `${name}: ${message}`);
      }
    }
    if (regular !== undefined) {
      const motionReport = reporter(MANIFEST, name);
      const found = input.motion ? input.motion(record, regular) : [];
      if (!found || found.some(({ rule }) => MOTION_LIMITS.includes(rule))) unmeasured.add(name);
      for (const { rule, message } of found ?? []) motionReport(rule, `${name}: ${message}`);
    }
    // The build that writes the fields needs the drawing first.
    if (!measurable) continue;
    const fields = derivedFields(name, files, sharp, record.tone !== undefined);
    for (const [field, value] of Object.entries(fields)) {
      if (JSON.stringify(record[field as keyof IconRecord]) !== JSON.stringify(value)) {
        reporter(MANIFEST, name)(
          "M2",
          `${name}: ${field} is out of date: run \`pnpm icons:build\``
        );
      }
    }
  }

  const taken = new Map<string, string>();
  const components = new Map<string, string>();
  for (const icon of manifest.icons) {
    const report = reporter(MANIFEST, icon.name);
    if (!sources.has(icon.name)) report("M1", `"${icon.name}" has no SVG`);

    // Two files that differ only by case are one file on macOS and Windows.
    const component = icon.component.toLowerCase();
    const rival = components.get(component);
    if (rival) report("N6", `"${icon.name}" and "${rival}" give the same component name`);
    components.set(component, icon.name);

    for (const name of [icon.name, ...icon.aliases.map((alias) => alias.name)]) {
      const owner = taken.get(name);
      if (owner) report("N6", `"${name}" is used by "${owner}" and "${icon.name}"`);
      taken.set(name, icon.name);
    }
  }

  for (const icon of input.base?.icons ?? []) {
    const report = reporter(MANIFEST, icon.name);
    for (const name of [icon.name, ...icon.aliases.map((alias) => alias.name)]) {
      if (!taken.has(name)) {
        report("N8", `"${name}" was published and is gone: keep it as an alias`);
      }
    }
    const renamed = records.has(icon.name)
      ? undefined
      : manifest.icons
          .flatMap((other) => other.aliases)
          .find((alias) => alias.name === icon.name && alias.deprecatedIn === null);
    if (renamed) report("N8", `alias "${icon.name}" needs the version in deprecatedIn`);
  }

  if (input.manifestText !== formatManifest(manifest)) {
    problems.push({
      file: MANIFEST,
      rule: "M2",
      message: "is not sorted or formatted: run `pnpm icons:build`",
    });
  }

  for (const exception of exceptions) {
    const { icon, rule, reason } = exception;
    const label = `${icon} (${rule})`;
    const report = (message: string) =>
      problems.push({ file: EXCEPTIONS, rule: "E1", message: `${label}: ${message}` });
    if (!EXCEPTIONAL_RULES.includes(rule)) report("this rule takes no exceptions");
    else if (
      !used.has(exception) &&
      !unread.has(icon) &&
      !(rule.startsWith("A") && unmeasured.has(icon))
    ) {
      report("is no longer needed: remove it");
    }
    if (reason.trim() === "") report("needs a reason");
  }
  const order = [...exceptions].sort(
    (a, b) =>
      byName({ name: a.icon }, { name: b.icon }) || byName({ name: a.rule }, { name: b.rule })
  );
  if (order.some((entry, index) => entry !== exceptions[index])) {
    problems.push({ file: EXCEPTIONS, rule: "E1", message: "is not sorted by icon and rule" });
  }

  if (!input.hasLicenses && manifest.icons.some((icon) => icon.source.kind === "imported")) {
    problems.push({
      file: "LICENSES",
      rule: "L1",
      message: "is missing, and imported drawings need their license text",
    });
  }

  return problems;
}

export function checkIcons(input: CheckInput): Problem[] {
  const steps = iconSteps(input);
  let step = steps.next();
  while (!step.done) step = steps.next();
  return step.value;
}

/** The same rules, with little memory: every icon is drawn in all its weights (see `settled`). */
export async function checkAllIcons(input: CheckInput): Promise<Problem[]> {
  const steps = iconSteps(input);
  let step = steps.next();
  while (!step.done) {
    await settled();
    step = steps.next();
  }
  return step.value;
}
