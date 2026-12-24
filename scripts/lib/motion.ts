/**
 * How each icon moves when it is animated: its archetype, and what the
 * archetype needs from the drawing. CONTRIBUTING.md explains the rules (A1 to
 * A3); spec s3 has the reasons.
 */
import { createHash } from "node:crypto";

import { Resvg } from "@resvg/resvg-js";

import type { IconRecord } from "./manifest.ts";
import { paintedBox, parseSvg } from "./svg.ts";

/** `custom` is an animation by hand, in icons/motion/<name>.json (Nível 2, choreography.ts). */
export const ARCHETYPES = [
  "spin",
  "swing",
  "pulse",
  "shift",
  "scale",
  "open",
  "appear",
  "custom",
] as const;
export type Archetype = (typeof ARCHETYPES)[number];
/** The archetypes the engine moves by itself. */
export type EngineArchetype = Exclude<Archetype, "custom">;

export const DIRECTIONS = [
  "up",
  "down",
  "left",
  "right",
  "up-right",
  "up-left",
  "down-right",
  "down-left",
] as const;
export type Direction = (typeof DIRECTIONS)[number];

/** What the record says besides the archetype. */
export interface Motion {
  /** Where `shift` moves the icon, and where `open` slides or turns its parts. Diagonals do not turn. */
  direction?: Direction;
  /** The pivot on the 24 grid, as "x y": of `swing`, and of `open` when its parts turn. */
  origin?: string;
  /** The elements of the regular drawing that `open` and `appear` move, by index. */
  parts?: number[];
}

/** What the generated component passes to the engine. */
export interface EngineMotion {
  archetype: EngineArchetype;
  direction?: Direction;
  origin?: [number, number];
  parts?: number[];
}

/** The archetypes that move parts of the drawing instead of the whole icon. */
export const WITH_PARTS: readonly Archetype[] = ["open", "appear"];

/** How far the ink may go past the 24 × 24 box at the extremes of a movement. */
export const MAX_REACH = 2;
/**
 * The extremes of the engine (animated/icon.tsx), which Node cannot import.
 * tests/motion.test.ts checks that they are the same.
 */
export const SWING_DEGREES = 8;
export const OPEN_DEGREES = 20;
export const PULSE_SCALE = 1.12;
export const DISTANCE = 2;

const DIAGONAL = Math.SQRT1_2;
export const STEP: Record<Direction, readonly [number, number]> = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
  "up-right": [DIAGONAL, -DIAGONAL],
  "up-left": [-DIAGONAL, -DIAGONAL],
  "down-right": [DIAGONAL, DIAGONAL],
  "down-left": [-DIAGONAL, DIAGONAL],
};
/** The four directions a turning `open` knows. */
const STRAIGHT: readonly Direction[] = ["up", "down", "left", "right"];

const has = (words: string[], ...wanted: string[]) => wanted.some((word) => words.includes(word));

/**
 * Turn the whole icon, when the first word is the thing that turns: not
 * `user-cog`. Only where it stays within MAX_REACH (A3 checks it).
 */
const SPIN = [
  "loader",
  "refresh",
  "rotate",
  "settings",
  "cog",
  "fan",
  "aperture",
  "iteration",
  "disc",
];
/** Hang from the top and swing. */
const SWING_HANGING = [
  "bell",
  "key",
  "phone",
  "alarm",
  "tag",
  "anchor",
  "lamp-ceiling",
  "lamp-wall-down",
];
/** Stand on the bottom and swing: tools in a hand, and plants in the wind. */
const SWING_STANDING = [
  "lamp",
  "hammer",
  "gavel",
  "axe",
  "pickaxe",
  "shovel",
  "wand",
  "umbrella",
  "hand",
  "leaf",
  "sprout",
  "tree",
  "trees",
  "flower",
  "palmtree",
];
/** Vehicles: they drive forward. */
const VEHICLES = [
  "car",
  "bus",
  "truck",
  "bike",
  "train",
  "tram",
  "ship",
  "sailboat",
  "plane",
  "rocket",
];
/** Move toward where they point. */
const SHIFT = [
  "arrow",
  "arrows",
  "chevron",
  "chevrons",
  "move",
  "download",
  "upload",
  "log",
  "send",
  "forward",
  "reply",
  "undo",
  "redo",
  "import",
  "external",
];
/** What the word says when the name has no direction in it. */
const IMPLIED: Record<string, Direction> = {
  download: "down",
  upload: "up",
  import: "down",
  send: "right",
  forward: "right",
  reply: "left",
  undo: "left",
  redo: "right",
  log: "right",
  external: "up-right",
};
/** Vehicles that do not drive to the right. */
const VEHICLE_WAY: Record<string, Direction> = {
  rocket: "up",
  "plane-takeoff": "up-right",
  "plane-landing": "down-right",
};
const VERTICAL = ["up", "down"];
const HORIZONTAL = ["left", "right"];

/**
 * Where an arrow in the name points. One vertical and one horizontal word make
 * a diagonal (`arrow-up-right`); a `corner-` arrow turns, and points where its
 * last word says (`corner-left-down` points down).
 */
function pointing(words: string[]): Direction | undefined {
  const named = words.filter((word) => VERTICAL.includes(word) || HORIZONTAL.includes(word));
  if (words[0] === "corner") return named.at(-1) as Direction | undefined;
  const vertical = named.find((word) => VERTICAL.includes(word));
  const horizontal = named.find((word) => HORIZONTAL.includes(word));
  if (vertical && horizontal) return `${vertical}-${horizontal}` as Direction;
  return named[0] as Direction | undefined;
}
/** Confirm or dismiss: a press. */
const SCALE = ["check", "plus", "minus", "x", "power", "thumbs"];
/** Call attention: a heartbeat. Every other icon also pulses, without a rule. */
const PULSE = [
  "heart",
  "alert",
  "info",
  "badge",
  "star",
  "sparkle",
  "sparkles",
  "zap",
  "flame",
  "siren",
  "activity",
  "radio",
];

export interface Suggestion {
  archetype: Archetype;
  motion?: Motion;
  /** `false`: no rule knew the name, and `pulse` is only the default. */
  byRule: boolean;
}

/**
 * The archetype a rule finds in the name. It is a starting point: a person
 * reviews it, and `open` and `appear` are never suggested, since they need
 * the parts of the drawing.
 */
export function suggestMotion(name: string, regular?: string): Suggestion {
  const words = name.split("-");
  const [first = ""] = words;

  if (SWING_HANGING.some((word) => name === word || name.startsWith(`${word}-`))) {
    return { archetype: "swing", byRule: true };
  }
  if (SWING_STANDING.includes(first)) {
    const origin = regular ? edgeOrigin(regular, "bottom") : undefined;
    return { archetype: "swing", ...(origin ? { motion: { origin } } : {}), byRule: true };
  }
  if (SPIN.includes(first)) return { archetype: "spin", byRule: true };
  if (VEHICLES.includes(first)) {
    const direction = VEHICLE_WAY[name] ?? VEHICLE_WAY[first] ?? "right";
    return { archetype: "shift", motion: { direction }, byRule: true };
  }
  if (first === "corner" || has(words, ...SHIFT)) {
    const direction =
      pointing(words) ??
      words.map((word) => IMPLIED[word]).find((word) => word !== undefined) ??
      "right";
    return { archetype: "shift", motion: { direction }, byRule: true };
  }
  if (SCALE.includes(first) || (["circle", "square"].includes(first) && has(words, ...SCALE))) {
    return { archetype: "scale", byRule: true };
  }
  if (has(words, ...PULSE)) return { archetype: "pulse", byRule: true };
  return { archetype: "pulse", byRule: false };
}

const round = (value: number) => Math.round(value * 2) / 2;

/** The middle of the top or bottom edge of the lines, on the half unit: where a swing hangs or stands. */
export function edgeOrigin(regular: string, edge: "top" | "bottom"): string {
  const box = paintedBox(parseSvg(regular).shapes, 0);
  return `${round((box.minX + box.maxX) / 2)} ${round(edge === "top" ? box.minY : box.maxY)}`;
}

export const parseOrigin = (origin: string): [number, number] => {
  const [x = Number.NaN, y = Number.NaN] = origin.trim().split(/\s+/).map(Number);
  return [x, y];
};

/** The element lines of a drawing in the standard format, one per element. */
export const elementLines = (regular: string) => regular.trim().split("\n").slice(1, -1);

/** A summary of the parts, so a reordered drawing does not move the wrong ones (A2). */
export function partsHash(regular: string, parts: readonly number[]): string {
  const lines = elementLines(regular);
  const hash = createHash("sha256");
  for (const index of parts) hash.update(`${lines[index]?.trim() ?? ""}\n`);
  return `sha256:${hash.digest("hex")}`;
}

/**
 * What the engine gets. A swing without an origin hangs from the top of its
 * lines; the engine itself would turn it on the center.
 */
export function engineMotion(record: IconRecord, regular: string): EngineMotion {
  const { motion = {} } = record;
  const archetype =
    record.archetype === undefined || record.archetype === "custom" ? "pulse" : record.archetype;
  const origin = motion.origin ?? (archetype === "swing" ? edgeOrigin(regular, "top") : undefined);
  return {
    archetype,
    ...(motion.direction ? { direction: motion.direction } : {}),
    ...(origin ? { origin: parseOrigin(origin) } : {}),
    ...(motion.parts ? { parts: motion.parts } : {}),
  };
}

const SCALE_UP = 10;
/** Room around the box, more than any movement can take. */
const PAD = 5;
const SIDE = (24 + 2 * PAD) * SCALE_UP;

/** How far the ink of a drawing goes past the 24 × 24 box, in units. */
export function reach(svg: string): number {
  const pixels = new Resvg(svg, {
    fitTo: { mode: "width", value: SIDE },
    font: { loadSystemFonts: false },
  }).render().pixels;
  let minX = SIDE;
  let minY = SIDE;
  let maxX = -1;
  let maxY = -1;
  for (let at = 0; at < SIDE * SIDE; at++) {
    if ((pixels[at * 4 + 3] ?? 0) < 128) continue;
    const x = at % SIDE;
    const y = Math.floor(at / SIDE);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  if (maxX < 0) return 0;
  const box = PAD * SCALE_UP;
  const end = SIDE - box;
  const past = Math.max(box - minX, box - minY, maxX + 1 - end, maxY + 1 - end, 0);
  return past / SCALE_UP;
}

/**
 * The regular drawing with SVG transforms: one on the whole of it, and one on
 * each element that has its own.
 */
export function posed(
  regular: string,
  whole: string | undefined,
  each: ReadonlyMap<number, string> = new Map()
): string {
  const lines = regular.trim().split("\n");
  const [open = "", ...rest] = lines;
  const close = rest.pop() ?? "</svg>";
  const header = open
    .replace('viewBox="0 0 24 24"', `viewBox="${-PAD} ${-PAD} ${24 + 2 * PAD} ${24 + 2 * PAD}"`)
    .replaceAll("currentColor", "#000");
  const body = rest.map((line, index) => {
    const transform = each.get(index);
    return transform ? `<g transform="${transform}">${line}</g>` : line;
  });
  const all = whole ? [`<g transform="${whole}">`, ...body, "</g>"] : body;
  return [header, ...all, close].join("\n");
}

/** The regular drawing with `transform` on the whole of it, or on some elements. */
function moved(regular: string, transform: string, parts?: readonly number[]): string {
  if (!parts) return posed(regular, transform);
  return posed(regular, undefined, new Map(parts.map((index) => [index, transform])));
}

/** The transforms at the extremes of a movement, in SVG terms. */
function extremes(motion: EngineMotion): string[] {
  const [ox, oy] = motion.origin ?? [12, 12];
  switch (motion.archetype) {
    case "spin":
      return Array.from({ length: 23 }, (_, step) => `rotate(${(step + 1) * 15} ${ox} ${oy})`);
    case "swing":
      return [`rotate(${SWING_DEGREES} ${ox} ${oy})`, `rotate(${-SWING_DEGREES} ${ox} ${oy})`];
    case "pulse":
      return [`translate(${ox} ${oy}) scale(${PULSE_SCALE}) translate(${-ox} ${-oy})`];
    case "shift": {
      const [x, y] = STEP[motion.direction ?? "right"];
      return [`translate(${x * DISTANCE} ${y * DISTANCE})`];
    }
    case "open": {
      const direction = motion.direction ?? "up";
      if (motion.origin) {
        const back = direction.startsWith("up") || direction === "left";
        return [`rotate(${back ? -OPEN_DEGREES : OPEN_DEGREES} ${ox} ${oy})`];
      }
      const [x, y] = STEP[direction];
      return [`translate(${x * DISTANCE} ${y * DISTANCE})`];
    }
    // Both only shrink.
    case "scale":
    case "appear":
      return [];
  }
}

/** The farthest the ink goes past the box at any extreme of the movement. */
export function motionReach(regular: string, motion: EngineMotion): number {
  const parts = WITH_PARTS.includes(motion.archetype) ? motion.parts : undefined;
  return Math.max(
    0,
    ...extremes(motion).map((transform) => reach(moved(regular, transform, parts)))
  );
}

/** A1 to A3: whether the record describes a movement the drawing can make. */
export function motionProblems(
  record: IconRecord,
  regular: string
): { rule: string; message: string }[] {
  const problems: { rule: string; message: string }[] = [];
  const report = (rule: string, message: string) => problems.push({ rule, message });
  const { archetype, motion = {}, partsHash: hash } = record;
  if (archetype === undefined) {
    report("A1", "has no archetype: pick one, see CONTRIBUTING.md");
    return problems;
  }
  // choreographyProblems checks the animation by hand.
  if (archetype === "custom") return problems;

  const count = elementLines(regular).length;
  const { parts, origin, direction } = motion;
  if (WITH_PARTS.includes(archetype)) {
    if (!parts || parts.length === 0) {
      report("A1", `${archetype} needs motion.parts: the elements it moves`);
    } else {
      const wrong = parts.filter((index) => !Number.isInteger(index) || index >= count);
      if (wrong.length > 0)
        report("A1", `motion.parts has ${wrong.join(", ")}: the drawing has ${count} elements`);
      if (new Set(parts).size !== parts.length) report("A1", "motion.parts repeats an element");
      if (new Set(parts).size >= count) {
        report(
          "A1",
          "motion.parts has every element: that is the whole icon, pick another archetype"
        );
      }
      const expected = partsHash(regular, parts);
      if (hash !== expected) {
        report(
          "A2",
          `the drawing changed and partsHash did not: check motion.parts; if they are right, set partsHash to "${expected}"`
        );
      }
    }
  } else {
    if (parts) report("A1", `motion.parts does nothing in ${archetype}`);
    if (hash) report("A1", `partsHash does nothing in ${archetype}`);
  }
  if (direction && archetype !== "shift" && archetype !== "open") {
    report("A1", `motion.direction does nothing in ${archetype}`);
  }
  if (archetype === "open" && origin !== undefined && direction && !STRAIGHT.includes(direction)) {
    report("A1", `open turns on its origin up, down, left or right, not ${direction}`);
  }
  if (origin !== undefined) {
    const [x, y] = parseOrigin(origin);
    if (!["swing", "open"].includes(archetype))
      report("A1", `motion.origin does nothing in ${archetype}`);
    else if (![x, y].every((value) => Number.isFinite(value) && value >= 0 && value <= 24)) {
      report("A1", `motion.origin "${origin}" is not "x y" on the 24 grid`);
    }
  }
  if (problems.length > 0) return problems;

  const far = motionReach(regular, engineMotion(record, regular));
  if (far > MAX_REACH + 0.05) {
    report(
      "A3",
      `${archetype} takes the ink ${far.toFixed(2)} units past the box; the limit is ${MAX_REACH}`
    );
  }
  return problems;
}
