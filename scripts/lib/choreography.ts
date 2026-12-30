/**
 * The animations by hand: `"archetype": "custom"` in the record, and the
 * movement in `icons/motion/<name>.json`. The build turns each file into the
 * frames the engine plays; the check measures them. An icon without one has no
 * animated copy.
 *
 * Format 2 adds, over the first one: an easing per track or frame, a spring for the way back to rest, a stagger
 * the build spreads over the parts, extras that only show while the icon
 * moves, lines split into pieces, a rule per style, and a base icon to inherit
 * from. CONTRIBUTING.md explains the format and the rules (A1 to A5).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { inkOf } from "./ink.ts";
import type { IconRecord } from "./manifest.ts";
import { elementLines, MAX_REACH, parseOrigin, partsHash, posed, reach } from "./motion.ts";
import { withSquareEnds } from "./sharp.ts";
import { piecesOf } from "./split.ts";
import { orderedAttributes, paintedBox, parseSvg, type Shape, type ShapeTag } from "./svg.ts";

export const MOTION_FOLDER = "icons/motion";
/** The approval ledger lives with the files it approves, and is not one of them. */
export const APPROVED_FILE = "approved.json";

export const TRIGGERS = ["hover", "click", "focus", "loop", "active"] as const;
export type Trigger = (typeof TRIGGERS)[number];

/** A moment of a track. Distances on the 24 grid, turns in degrees. Missing fields stay at rest. */
export interface Step {
  x?: number;
  y?: number;
  rotate?: number;
  /** Times the size: one number, or across and down. */
  scale?: number | [number, number];
  opacity?: number;
  /** Where in the track, from 0 to 1. Without it, between its neighbours, like the Web Animations API. */
  offset?: number;
}

/** A moment of `frames`, and how it goes to the next one. */
export interface FrameStep extends Step {
  /** From this frame to the next, instead of the track's easing. The last frame has none. */
  easing?: string;
}

/**
 * The springs of the motion guide, by their damping ratio: how far each goes
 * past its last frame is 5%, 16% and 30% of the way. The leg gives the time, so
 * the ratio is all that changes the shape.
 */
export const SPRINGS = { firm: 0.7, lively: 0.5, loose: 0.36 } as const;
export type SpringName = keyof typeof SPRINGS;

/**
 * What a track moves: an element of the regular drawing by index, an extra as
 * `"e<n>"`, or a piece of a split element as `"<element>.<piece>"`.
 */
export type PartReference = number | string;

export interface Track {
  /** Without them, the whole icon. */
  parts?: PartReference[];
  /** The pivot on the 24 grid as "x y", or "center": each part on its own middle. Defaults to "12 12". */
  origin?: string;
  /** When the track plays, as a share of the run: [start, end]. Defaults to [0, 1]. */
  at?: [number, number];
  /** Starts anywhere and ends at rest, together with the track of the whole icon. */
  frames: FrameStep[];
  /** Where `active` stays. */
  pose?: Step;
  /** From each frame to the next, instead of the icon's easing; a frame may have its own. */
  easing?: string;
  /** From the last frame but one to the last, instead of an easing: the way back to rest. */
  spring?: SpringName;
  /**
   * Each part plays this share of the run after the one before it, in the order
   * of `parts`: `at` is the window of the first, and the others end later too.
   */
  stagger?: number;
  /** Its parts may touch parts they are apart from at rest. */
  touch?: boolean;
}

/** A line of the drawing in pieces, so each piece moves on its own. */
export interface Split {
  part: number;
  /** The path data of each piece: together they draw the line again. */
  segments: string[];
}

/** The styles a rule can name: every style but regular. */
export const STYLE_NAMES = ["thin", "light", "bold", "sharp", "filled", "duotone"] as const;
export type StyleName = (typeof STYLE_NAMES)[number];

/**
 * The movement of a style whose drawing does not have the parts of the regular
 * one, such as a solid with the details cut out: its parts are the elements of
 * that drawing. The trigger and the times are the ones of the file. Its extras
 * go along with the whole icon, so one can cover a cut-out detail as it turns.
 */
export interface OwnMovement {
  tracks: Track[];
  extras?: string[];
  split?: Split[];
}

/** The styles that may have a movement of their own: the ones with their own drawing. */
export const OWN_STYLES = ["sharp", "filled"] as const;
type OwnStyle = (typeof OWN_STYLES)[number];

/**
 * How a style plays: `auto` finds the parts in its drawing, `static` keeps it
 * still, a list gives the index in its drawing of each regular element, and an
 * object is a movement of its own.
 */
export type StyleRule = "auto" | "static" | number[] | OwnMovement;

const isOwn = (rule: StyleRule | undefined): rule is OwnMovement =>
  typeof rule === "object" && !Array.isArray(rule);

/** The text of `icons/motion/<name>.json`. */
export interface Choreography {
  $schema?: string;
  /** 2 for the second format. Without it, the first. */
  version?: 2;
  /** In one sentence, what the movement shows. Format 2 needs it. */
  intent?: string;
  /** The group of the motion guide the icon follows. */
  family?: string;
  /** An icon this one is drawn from: its tracks, extras and pieces come first. */
  base?: string | null;
  /** What the preview on the site uses and the docs recommend. */
  trigger?: Trigger;
  /** One run, in ms. */
  duration?: number;
  /** A CSS easing between each two frames: a keyword or a `cubic-bezier` that does not overshoot. */
  easing?: string;
  /** One cycle of `loop`, in ms: in format 2, a run and then a rest. Defaults to three runs. */
  cycle?: number;
  tracks: Track[];
  /** Shapes the drawing does not have, on the 24 grid, hidden at rest: `<path d="…" />`. */
  extras?: string[];
  /** The extras go along with the whole icon: set by the build for the movement of its own of a style, never in a file. */
  together?: true;
  split?: Split[];
  variants?: Partial<Record<StyleName, StyleRule>>;
}

/**
 * A frame as the engine plays it (`IconFrame` in animated/icon.tsx): offset, x,
 * y, rotate, scaleX, scaleY, opacity, on the 24 grid. The values at rest at the
 * end are left out, and scaleY when it is scaleX.
 */
export type EngineFrame = number[];

export interface EngineTrack {
  parts?: number[];
  origin?: [number, number] | "center";
  run: EngineFrame[];
  pose?: EngineFrame;
  /** From each frame to the next: `""` for the icon's easing, a number for a spring. The last one goes on. */
  easing?: EngineEasing[];
}

/** `IconEasing` in animated/icon.tsx. */
export type EngineEasing = string | number;

/** An element the animated copy adds after the drawing, with its attributes named as in JSX. */
export type EngineElement = [tag: ShapeTag, props: Record<string, string>];

/** What the generated component passes to the engine. */
export interface EngineChoreography {
  duration: number;
  easing: string;
  cycle: number;
  /** `loop` stands still from the end of the run to the end of the cycle. */
  rests?: true;
  tracks: EngineTrack[];
  /** Styles whose drawing does not line up with the parts: there the icon stays still. */
  still?: string[];
  /** The elements `duotone` paints behind, when one of them is a part that moves. */
  tone?: number[];
  /** The pieces of split elements, then the extras, all hidden at rest. */
  add?: EngineElement[];
  /** How many of `add` are extras, when the whole icon moves: they stay out of it. */
  apart?: number;
  /** For a style with its elements in another order: the index there of each one. */
  map?: Partial<Record<string, number[]>>;
  /** For a style with a movement of its own. `still` lists it too, for an engine from before this. */
  styles?: Partial<Record<string, Pick<EngineChoreography, "tracks" | "add" | "apart">>>;
}

/** The longest are for weight and balance to settle; each family of the motion guide has its own times. */
export const DURATION = [150, 1600] as const;
export const CYCLE = [800, 3600] as const;
/** The easing of format 2 when the file gives none. */
const DEFAULT_EASING = "ease-out";
const KEYWORDS = ["linear", "ease", "ease-in", "ease-out", "ease-in-out"];

type Problem = { rule: string; message: string };

/**
 * Every `icons/motion/*.json`, by icon name. A file that is not JSON goes in
 * `broken`, with the reason, or throws with its name when there is no `broken`.
 */
export function readChoreographies(
  root: string,
  broken?: Map<string, string>
): Map<string, Choreography> {
  const folder = path.join(root, MOTION_FOLDER);
  const files = new Map<string, Choreography>();
  if (!existsSync(folder)) return files;
  for (const file of readdirSync(folder).sort()) {
    if (!file.endsWith(".json") || file === APPROVED_FILE) continue;
    const name = file.slice(0, -".json".length);
    const text = readFileSync(path.join(folder, file), "utf8");
    try {
      files.set(name, JSON.parse(text) as Choreography);
    } catch (error) {
      const reason = `is not JSON: ${error instanceof Error ? error.message : String(error)}`;
      if (!broken) throw new Error(`${MOTION_FOLDER}/${file} ${reason}`);
      broken.set(name, reason);
    }
  }
  return files;
}

/** An easing the check can trust: it never takes a frame past its neighbours. */
export function calmEasing(easing: string): boolean {
  if (KEYWORDS.includes(easing)) return true;
  const match = /^cubic-bezier\(([^)]*)\)$/.exec(easing.replaceAll(" ", ""));
  const values = match?.[1]?.split(",").map(Number) ?? [];
  return values.length === 4 && values.every((value) => value >= 0 && value <= 1);
}

/**
 * The curve of a spring from 0 to 1, as 37 even points, until what is left is
 * 0.8% of the way: what `springEasing` in animated/icon.tsx writes as
 * `linear()`. The same steps, so the same numbers; a test compares them.
 */
export function springPoints(ratio: number): number[] {
  const turn = Math.sqrt(1 - ratio * ratio);
  return Array.from({ length: 37 }, (_, index) => {
    const faded = (index / 36) * 4.8;
    const angle = (faded / ratio) * turn;
    const left = Math.exp(-faded) * (Math.cos(angle) + (ratio / turn) * Math.sin(angle));
    return index === 36 ? 1 : Math.round((1 - left) * 10_000) / 10_000;
  });
}

/** Where each step of a track falls, filled in like the Web Animations API. */
export function offsets(frames: readonly Step[]): number[] {
  const known = frames.map((frame, index) => {
    if (frame.offset !== undefined) return frame.offset;
    if (index === 0) return 0;
    return index === frames.length - 1 ? 1 : undefined;
  });
  const result: number[] = [];
  let last = 0;
  for (let index = 0; index < known.length; index++) {
    const value = known[index];
    if (value !== undefined) {
      result.push(value);
      last = index;
      continue;
    }
    const next = known.findIndex((item, at) => at > index && item !== undefined);
    const from = known[last] ?? 0;
    const to = known[next] ?? 1;
    result.push(from + ((to - from) * (index - last)) / (next - last));
  }
  return result;
}

/** Where a track is at one moment: the frame values, filled in. */
export interface Values {
  x: number;
  y: number;
  rotate: number;
  sx: number;
  sy: number;
  opacity: number;
}

export const valuesOf = (step: Step): Values => {
  const [sx, sy] = Array.isArray(step.scale) ? step.scale : [step.scale ?? 1, step.scale ?? 1];
  return {
    x: step.x ?? 0,
    y: step.y ?? 0,
    rotate: step.rotate ?? 0,
    sx,
    sy,
    opacity: step.opacity ?? 1,
  };
};

/** A track of a file with its parts found: indices of the regular drawing, then of the added shapes. */
export interface MovingTrack extends Omit<Track, "parts" | "stagger"> {
  parts?: number[];
  /** It moves extras, which rest hidden. */
  extra: boolean;
}

/**
 * A file read against its drawing: the base folded in, the stagger spread, the
 * parts found. `add` is what the animated copy draws after the drawing: the
 * pieces of the split elements, in `hide`, then the extras, hidden at rest. The
 * whole icon is the drawing and the pieces: the extras stay out of its track.
 */
export interface Moving {
  trigger: Trigger;
  duration: number;
  easing: string;
  cycle: number;
  /** A loop plays the run at its own speed, then rests: format 2, with a cycle longer than the run. */
  rests: boolean;
  tracks: MovingTrack[];
  regular: string;
  /** Elements of the regular drawing. */
  count: number;
  add: Shape[];
  /** How many of `add`, at its end, are extras; the rest are pieces. */
  extras: number;
  /** How many of them stay where they are when the whole icon moves: all, but for the movement of its own of a style. */
  apart: number;
  /** Tracks as the file and its base write them, before a stagger spreads them. */
  written: number;
  hide: number[];
  variants: Partial<Record<StyleName, StyleRule>>;
}

const cycleOf = (choreography: { duration: number; cycle?: number }) =>
  choreography.cycle ?? Math.min(CYCLE[1], Math.max(CYCLE[0], choreography.duration * 3));

const EXTRA = /^e(\d+)$/;
const PIECE = /^(\d+)\.(\d+)$/;

/** One shape out of the text of an extra. */
function extraShape(text: string): Shape {
  const { shapes } = parseSvg(`<svg>${text}</svg>`);
  if (shapes.length !== 1) throw new Error("has more than one shape");
  const [shape] = shapes as [Shape];
  return shape;
}

/** The same element lines in another drawing: index there of each line here, by its text. */
function matchLines(from: string, to: string): (number | undefined)[] {
  const mine = elementLines(from).map((line) => line.trim());
  const theirs = elementLines(to).map((line) => line.trim());
  const used = new Set<number>();
  return mine.map((line) => {
    const index = theirs.findIndex((other, at) => other === line && !used.has(at));
    if (index < 0) return undefined;
    used.add(index);
    return index;
  });
}

/**
 * A file with its base folded in: the base's tracks, extras and pieces first,
 * with its elements found in this drawing by their text. Problems go in A5.
 */
function withBase(
  choreography: Choreography,
  base: Base | undefined,
  regular: string,
  report: (rule: string, message: string) => void
): Choreography {
  if (!choreography.base) return choreography;
  if (!base) {
    report("A5", `base "${choreography.base}" has no animation by hand, or its file is not valid`);
    return choreography;
  }
  if (base.choreography.base) {
    report("A5", `base "${base.name}" has a base of its own: one level only`);
    return choreography;
  }
  const found = matchLines(base.regular, regular);
  const move = (index: number) => {
    const at = found[index];
    if (at === undefined) report("A5", `element ${index} of "${base.name}" is not in the drawing`);
    return at ?? index;
  };
  const extras = base.choreography.extras?.length ?? 0;
  const moveReference = (reference: PartReference): PartReference => {
    if (typeof reference === "number") return move(reference);
    const piece = PIECE.exec(reference);
    return piece ? `${move(Number(piece[1]))}.${piece[2]}` : reference;
  };
  const shiftExtra = (reference: PartReference): PartReference => {
    const extra = typeof reference === "string" ? EXTRA.exec(reference) : null;
    return extra ? `e${Number(extra[1]) + extras}` : reference;
  };
  const inherited = base.choreography;
  return {
    ...inherited,
    ...Object.fromEntries(Object.entries(choreography).filter(([, value]) => value !== undefined)),
    tracks: [
      ...inherited.tracks.map((track) => ({
        ...track,
        ...(track.parts ? { parts: track.parts.map(moveReference) } : {}),
      })),
      ...choreography.tracks.map((track) => ({
        ...track,
        ...(track.parts ? { parts: track.parts.map(shiftExtra) } : {}),
      })),
    ],
    extras: [...(inherited.extras ?? []), ...(choreography.extras ?? [])],
    split: [
      ...(inherited.split ?? []).map((split) => ({ ...split, part: move(split.part) })),
      ...(choreography.split ?? []),
    ],
    variants: choreography.variants ?? inherited.variants,
  };
}

/**
 * A stagger as one track per part. Each plays the whole of `at`, that much later
 * than the one before it: the movement of a part is as long as without a stagger.
 */
function spread(track: Track, report: (rule: string, message: string) => void): Track[] {
  const { stagger, ...rest } = track;
  if (stagger === undefined) return [track];
  const parts = track.parts ?? [];
  if (parts.length < 2) {
    report("A1", "a stagger needs two parts or more");
    return [rest];
  }
  const [start, end] = track.at ?? [0, 1];
  const last = round(end + (parts.length - 1) * stagger);
  if (last > 1) {
    report(
      "A1",
      `a stagger of ${stagger} takes the last of ${parts.length} parts to ${last} of the run: end "at" at ${round(end - last + 1)} or before`
    );
    return [rest];
  }
  return parts.map((part, index) => {
    const later = index * stagger;
    return { ...rest, parts: [part], at: [round(start + later), round(end + later)] };
  });
}

/**
 * A file read against its drawing, with the problems of its parts. Without
 * problems, `moving` is what the build plays and the check measures.
 */
export function resolveChoreography(
  original: Choreography,
  regular: string,
  base?: Base
): { moving?: Moving; problems: Problem[] } {
  const problems: Problem[] = [];
  const report = (rule: string, message: string) => problems.push({ rule, message });
  const choreography = withBase(original, base, regular, report);
  const count = elementLines(regular).length;
  const shapes = parseSvg(regular).shapes;
  const solid = isSolid(regular);

  const extras: Shape[] = [];
  (choreography.extras ?? []).forEach((text, index) => {
    try {
      extras.push(extraShape(text));
    } catch (error) {
      report("A5", `extra ${index} ${error instanceof Error ? error.message : String(error)}`);
    }
  });

  const pieces: Shape[] = [];
  /** Index in `add` of the first piece of each split element. */
  const firstPiece = new Map<number, { at: number; count: number }>();
  for (const { part, segments } of choreography.split ?? []) {
    const shape = shapes[part];
    if (!shape) {
      report("A5", `split part ${part}: the drawing has ${count} elements`);
      continue;
    }
    if (firstPiece.has(part)) {
      report("A5", `part ${part} is split twice`);
      continue;
    }
    try {
      const found = solid(shape)
        ? solidPieces(regular, part, shape, segments)
        : piecesOf(shape, segments);
      firstPiece.set(part, { at: pieces.length, count: found.length });
      pieces.push(...found);
    } catch (error) {
      report("A5", `split part ${part}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  const tracks: MovingTrack[] = [];
  choreography.tracks
    .flatMap((track) => spread(track, report))
    .forEach((track, index) => {
      const name = `track ${index}`;
      let kinds = 0;
      const found = track.parts?.flatMap((reference): number[] => {
        if (typeof reference === "number") {
          kinds |= 1;
          if (reference >= count) {
            report("A1", `${name} moves part ${reference}: the drawing has ${count} elements`);
          } else if (firstPiece.has(reference)) {
            report("A5", `${name} moves part ${reference}, which is split: move its pieces`);
          }
          return [reference];
        }
        const extra = EXTRA.exec(reference);
        if (extra) {
          kinds |= 2;
          const at = Number(extra[1]);
          if (at >= (choreography.extras?.length ?? 0)) {
            report(
              "A5",
              `${name} moves extra ${at}: there are ${choreography.extras?.length ?? 0}`
            );
          }
          return [count + pieces.length + at];
        }
        const piece = PIECE.exec(reference);
        const split = piece ? firstPiece.get(Number(piece[1])) : undefined;
        if (!piece || !split || Number(piece[2]) >= split.count) {
          report("A5", `${name} moves "${reference}": not an element, an extra or a piece`);
          return [];
        }
        kinds |= 1;
        return [count + split.at + Number(piece[2])];
      });
      if (kinds === 3) report("A5", `${name} moves extras and drawn parts: extras rest hidden`);
      // A spread track has no stagger left; its parts are now found.
      const moving: MovingTrack = { ...track, parts: found, extra: kinds === 2 };
      if (!found) delete moving.parts;
      tracks.push(moving);
    });

  if (!choreography.trigger || choreography.duration === undefined) {
    report("A1", "a trigger and a duration are needed, here or in the base");
    return { problems };
  }
  const easing = choreography.easing ?? (choreography.version === 2 ? DEFAULT_EASING : undefined);
  if (!easing) {
    report("A1", "the first format needs an easing");
    return { problems };
  }
  if (problems.length > 0) return { problems };
  const cycle = cycleOf({ duration: choreography.duration, cycle: choreography.cycle });
  return {
    moving: {
      trigger: choreography.trigger,
      duration: choreography.duration,
      easing,
      cycle,
      rests: choreography.version === 2 && cycle > choreography.duration,
      tracks,
      regular,
      count,
      add: [...pieces, ...extras],
      extras: extras.length,
      apart: choreography.together ? 0 : extras.length,
      hide: [...firstPiece.keys()].sort((a, b) => a - b),
      variants: choreography.variants ?? {},
      written: choreography.tracks.length,
    },
    problems,
  };
}

/** A step of a track with its place in the whole run, and how it goes to the next one. */
interface Moved {
  offset: number;
  values: Values;
  /** Without it, the icon's easing. */
  easing?: string | number;
}

/** Each step of a track with its place in the whole run, held before and after the track. */
function timeline(track: MovingTrack): Moved[] {
  const [start, end] = track.at ?? [0, 1];
  const places = offsets(track.frames);
  // The way back to rest; a hold after it goes on with the same easing.
  const back = track.frames.length - 2;
  const easingOf = (index: number) => track.frames[index]?.easing ?? track.easing;
  const steps = track.frames.map((frame, index): Moved => ({
    offset: start + (places[index] ?? 0) * (end - start),
    values: valuesOf(frame),
    easing: index >= back && track.spring ? SPRINGS[track.spring] : easingOf(Math.min(index, back)),
  }));
  const first = steps[0];
  const last = steps.at(-1);
  if (first && first.offset > 0) steps.unshift({ ...first, offset: 0 });
  if (last && last.offset < 1) steps.push({ ...last, offset: 1 });
  return steps;
}

const round = (value: number) => Math.round(value * 10_000) / 10_000;

/**
 * The easing of each leg as the engine takes it, without the ones at the end
 * that repeat the one before; none when every leg has the icon's.
 */
function engineEasings(steps: readonly Moved[]): EngineEasing[] | undefined {
  const easings = steps.slice(0, -1).map(({ easing = "" }): EngineEasing => easing);
  while (easings.length > 1 && easings.at(-1) === easings.at(-2)) easings.pop();
  return easings.length === 1 && easings[0] === "" ? undefined : easings;
}

/** The values of a frame, with the ones at rest at the end left out. */
export function compactFrame(offset: number, values: Values): EngineFrame {
  const { x, y, rotate, sx, sy, opacity } = values;
  const frame = [offset, x, y, rotate, sx, sy, opacity].map(round);
  const rest = [Number.NaN, 0, 0, 0, 1, round(sx), 1];
  while (frame.length > 1 && frame.at(-1) === rest[frame.length - 1]) frame.pop();
  return frame;
}

const originOf = (origin: string | undefined): [number, number] | "center" | undefined =>
  origin === undefined || origin === "center" ? origin : parseOrigin(origin);

const camelCase = (name: string) =>
  name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());

/** A shape as the engine adds it, hidden at rest. */
const engineElement = (shape: Shape): EngineElement => [
  shape.tag,
  {
    ...Object.fromEntries(
      orderedAttributes(shape).map(([name, value]) => [camelCase(name), value])
    ),
    opacity: "0",
  },
];

/** What a style does: the styles that stay still, the order of the others, and what `duotone` moves. */
export interface StyleMotion {
  still: string[];
  map: Partial<Record<string, number[]>>;
  /** The elements `duotone` paints behind, when one of them moves. */
  tone?: number[];
  /** The styles with a movement of their own, read against their drawing. */
  own?: Partial<Record<OwnStyle, Moving>>;
}

/**
 * What changes places while a split icon moves: the pieces no track moves show,
 * and the elements they draw again hide. At rest it is the other way round, so
 * the icon stands still as the static one, without a seam at the cuts.
 */
function swapTracks(moving: Moving): EngineTrack[] {
  const posed = moving.tracks.every((track) => track.pose);
  const moved = new Set(moving.tracks.flatMap((track) => track.parts ?? []));
  const pieces = moving.add
    .map((_, index) => moving.count + index)
    .slice(0, moving.add.length - moving.extras)
    .filter((part) => !moved.has(part));
  const held = (parts: number[], opacity: number): EngineTrack[] => {
    if (parts.length === 0) return [];
    const [start, end] = [0, 1].map((offset) => compactFrame(offset, valuesOf({ opacity }))) as [
      EngineFrame,
      EngineFrame,
    ];
    return [{ parts, run: [start, end], ...(posed ? { pose: end } : {}) }];
  };
  return [...held(pieces, 1), ...held(moving.hide, 0)];
}

/**
 * The frames the engine plays: one timeline per track, all as long as the run,
 * with what each style does (`styleMotion`).
 */
export function engineChoreography(
  moving: Moving,
  styles: StyleMotion = { still: [], map: {} }
): EngineChoreography {
  const map = Object.entries(styles.map);
  const own = Object.entries(styles.own ?? {}).map(([style, movement]) => {
    const { tracks, add, apart } = engineChoreography(movement);
    return [style, { tracks, ...(add ? { add } : {}), ...(apart ? { apart } : {}) }] as const;
  });
  const still = STYLE_NAMES.filter(
    (style) => styles.still.includes(style) || own.some(([name]) => name === style)
  );
  const tracks = moving.tracks.map((track): EngineTrack => {
    const origin = originOf(track.origin);
    const steps = timeline(track);
    const easing = engineEasings(steps);
    return {
      ...(track.parts ? { parts: track.parts } : {}),
      ...(origin ? { origin } : {}),
      run: steps.map(({ offset, values }) => compactFrame(offset, values)),
      ...(track.pose ? { pose: compactFrame(1, valuesOf(track.pose)) } : {}),
      ...(easing ? { easing } : {}),
    };
  });
  return {
    duration: moving.duration,
    easing: moving.easing,
    cycle: moving.cycle,
    ...(moving.rests ? { rests: true as const } : {}),
    tracks: [...tracks, ...swapTracks(moving)],
    ...(still.length > 0 ? { still } : {}),
    ...(styles.tone ? { tone: [...styles.tone] } : {}),
    ...(moving.add.length > 0 ? { add: moving.add.map(engineElement) } : {}),
    ...(moving.apart > 0 && moving.tracks.some((track) => !track.parts)
      ? { apart: moving.apart }
      : {}),
    ...(map.length > 0 ? { map: Object.fromEntries(map) } : {}),
    ...(own.length > 0 ? { styles: Object.fromEntries(own) } : {}),
  };
}

/** How far the middle and the size of an element may change from one style to the other and still be the same part. */
const LINED_UP = 2;

const boxOf = (shape: Shape) => {
  const box = paintedBox([shape], 0);
  return {
    x: (box.minX + box.maxX) / 2,
    y: (box.minY + box.maxY) / 2,
    width: box.maxX - box.minX,
    height: box.maxY - box.minY,
  };
};

/**
 * Whether a drawing of another style has the elements of the regular one, in
 * the same order: the same tags, and each moved part about where it was.
 */
export function linedUp(regular: string, other: string, parts: readonly number[]): boolean {
  const mine = parseSvg(regular).shapes;
  const theirs = parseSvg(other).shapes;
  if (mine.length !== theirs.length) return false;
  if (mine.some((shape, index) => shape.tag !== theirs[index]?.tag)) return false;
  return parts.every((part) => {
    const a = mine[part];
    const b = theirs[part];
    if (!a || !b) return false;
    const [boxA, boxB] = [boxOf(a), boxOf(b)];
    return Math.hypot(boxA.x - boxB.x, boxA.y - boxB.y) <= LINED_UP;
  });
}

/**
 * The element of another drawing for each moved part of the regular one, when
 * the two have as many elements in another order: about the same middle and
 * size, each used once. Undefined when one is missing. A drawing with fewer
 * elements merged some, and a merged one would move what should stay.
 */
export function findParts(
  regular: string,
  other: string,
  parts: readonly number[]
): Map<number, number> | undefined {
  const mine = parseSvg(regular).shapes;
  const theirs = parseSvg(other).shapes.map(boxOf);
  if (theirs.length !== mine.length) return undefined;
  const found = new Map<number, number>();
  for (const part of parts) {
    const shape = mine[part];
    if (!shape) return undefined;
    const box = boxOf(shape);
    let best: number | undefined;
    let distance = Infinity;
    theirs.forEach((candidate, index) => {
      if ([...found.values()].includes(index)) return;
      if (Math.abs(candidate.width - box.width) > LINED_UP) return;
      if (Math.abs(candidate.height - box.height) > LINED_UP) return;
      const away = Math.hypot(candidate.x - box.x, candidate.y - box.y);
      if (away <= LINED_UP && away < distance) [best, distance] = [index, away];
    });
    if (best === undefined) return undefined;
    found.set(part, best);
  }
  return found;
}

/** Every element of the regular drawing the tracks move, in order: what `partsHash` sums up. */
export function movedParts(moving: Moving): number[] {
  const parts = moving.tracks
    .flatMap((track) => track.parts ?? [])
    .filter((part) => part < moving.count);
  // A split element is in its pieces: the drawing changing it changes them.
  return [...new Set([...parts, ...moving.hide])].sort((a, b) => a - b);
}

/** What the styles of an icon draw, besides the regular shapes. */
export interface StyleDrawings {
  /** The styles the icon has: a rule about another one says nothing. Without it, all of them. */
  variants?: readonly string[];
  sharp?: string;
  filled?: string;
  /** The elements of the regular drawing `duotone` paints behind it. */
  tone?: number[];
}

/** The side of the image the seams are measured on, in pixels. */
const SEAM_SIDE = 960;
/**
 * How much of the ink the square ends of the pieces may change in `sharp`, as a
 * share. The cuts of a ring stay under it; a line with corners goes past it.
 */
const SEAM = 0.002;

/** Whether a shape of a drawing is painted inside: by itself, or by the svg around it. */
export function isSolid(drawing: string): (shape: Shape) => boolean {
  const around = /<svg[^>]*\sfill="([^"]*)"/.exec(drawing)?.[1] ?? "none";
  return ({ attributes }) => (attributes.fill ?? around) !== "none";
}

/**
 * The pieces of a solid shape: areas instead of lengths, so together they have
 * to paint what it paints, to within `SEAM`.
 */
function solidPieces(
  drawing: string,
  part: number,
  { attributes }: Shape,
  segments: readonly string[]
): Shape[] {
  const rule = attributes["fill-rule"];
  const pieces = segments.map((d): Shape => ({
    tag: "path",
    attributes: { d, ...(rule ? { "fill-rule": rule } : {}) },
  }));
  const [open = "", ...lines] = drawing.replaceAll("currentColor", "#000").trim().split("\n");
  const drawn = pieces.map(
    (piece) =>
      `<path ${orderedAttributes(piece)
        .map(([name, value]) => `${name}="${value}"`)
        .join(" ")} />`
  );
  const whole = inkOf([open, lines[part], "</svg>"].join("\n"), SEAM_SIDE);
  const again = inkOf([open, ...drawn, "</svg>"].join("\n"), SEAM_SIDE);
  if (differs(whole, again)) throw new Error("the segments do not paint the element again");
  return pieces;
}

/** Whether two inks differ by more than `SEAM` of the first. */
function differs(whole: Uint8Array, again: Uint8Array): boolean {
  let ink = 0;
  let changed = 0;
  whole.forEach((painted, at) => {
    ink += painted;
    if (painted !== again[at]) changed++;
  });
  return changed > ink * SEAM;
}

/** Whether the pieces of the split lines, with square ends, draw the `sharp` icon again. */
function squareSeams(
  moving: Moving,
  sharp: string | undefined,
  order: (index: number) => number
): boolean {
  // Without a drawing of its own, `sharp` is the regular one with square ends.
  const drawing = (sharp ?? moving.regular)
    .replace(/stroke-linecap="[^"]*"/, 'stroke-linecap="square"')
    .replace(/stroke-linejoin="[^"]*"/, 'stroke-linejoin="miter"')
    .replaceAll("currentColor", "#000")
    .trim();
  const lines = drawing.split("\n");
  const hidden = moving.hide.map(order);
  const pieces = moving.add
    .slice(0, moving.add.length - moving.extras)
    .map((shape) => `<path d="${shape.attributes.d}" />`);
  const split = [
    ...lines.slice(0, 1),
    ...lines.slice(1, -1).filter((_, index) => !hidden.includes(index)),
    ...pieces,
    ...lines.slice(-1),
  ].join("\n");
  return !differs(inkOf(drawing, SEAM_SIDE), inkOf(split, SEAM_SIDE));
}

/**
 * The movement of its own a style has, read against its drawing, as if it were
 * the regular one. None when the style takes the movement of the icon.
 */
function ownMovement(
  moving: Pick<Moving, "variants" | "trigger" | "duration" | "easing" | "cycle" | "regular">,
  drawings: StyleDrawings,
  style: OwnStyle
): { file: Choreography; drawing: string } | undefined {
  const rule = moving.variants[style];
  if (!isOwn(rule)) return undefined;
  // Without a drawing of its own, `sharp` is the regular one with square ends.
  const drawing =
    drawings[style] ?? (style === "sharp" ? withSquareEnds(moving.regular) : undefined);
  if (drawing === undefined) return undefined;
  const { trigger, duration, easing, cycle } = moving;
  return {
    drawing,
    file: { ...rule, version: 2, together: true, trigger, duration, easing, cycle },
  };
}

/**
 * What each style does with the movement. The weights and duotone draw the
 * regular shapes, and a movement of the whole icon works in every style; a
 * style with its own drawing plays when its elements line up, or are found,
 * and stays still when not. A split line plays in `sharp` when its pieces draw
 * the icon again with square ends, not in a `filled` drawing, and not over a
 * layer of `duotone` that would stay behind.
 */
export function styleMotion(moving: Moving, drawings: StyleDrawings): StyleMotion {
  const still: string[] = [];
  const map: Partial<Record<string, number[]>> = {};
  const own: Partial<Record<OwnStyle, Moving>> = {};
  const parts = movedParts(moving);
  for (const style of STYLE_NAMES) {
    if (drawings.variants && !drawings.variants.includes(style)) continue;
    if (style === "sharp" || style === "filled") {
      const movement = ownMovement(moving, drawings, style);
      if (movement) {
        const found = resolveChoreography(movement.file, movement.drawing).moving;
        // With a problem, which the check reports, it stays still.
        if (found) own[style] = found;
        else still.push(style);
        continue;
      }
    }
    const rule = moving.variants[style] ?? "auto";
    const splits =
      moving.hide.length > 0 &&
      ((style === "filled" && drawings.filled !== undefined) ||
        (style === "duotone" && moving.hide.some((part) => drawings.tone?.includes(part))));
    if (rule === "static" || splits) {
      still.push(style);
      continue;
    }
    const drawing = style === "sharp" || style === "filled" ? drawings[style] : undefined;
    const seams = (order: (index: number) => number) =>
      style !== "sharp" || moving.hide.length === 0 || squareSeams(moving, drawing, order);
    if (drawing === undefined) {
      if (!seams((index) => index)) still.push(style);
      continue;
    }
    const size = elementLines(drawing).length;
    const full = (order: (index: number) => number) => [
      ...Array.from({ length: moving.count }, (_, index) => order(index)),
      ...moving.add.map((_, index) => size + index),
    ];
    if (Array.isArray(rule)) {
      map[style] = full((index) => rule[index] ?? index);
      continue;
    }
    if (parts.length === 0) {
      // Only the extras are looked up, after the elements this style draws.
      if (moving.add.length > 0 && size !== moving.count) map[style] = full((index) => index);
      continue;
    }
    const inPlace = linedUp(moving.regular, drawing, parts);
    const found = inPlace ? undefined : findParts(moving.regular, drawing, parts);
    const order = (index: number) => found?.get(index) ?? index;
    if ((!inPlace && !found) || !seams(order)) still.push(style);
    else if (found) map[style] = full(order);
  }
  const tone = drawings.tone?.some((index) => parts.includes(index)) && !still.includes("duotone");
  return {
    still,
    map,
    ...(tone ? { tone: drawings.tone } : {}),
    ...(Object.keys(own).length > 0 ? { own } : {}),
  };
}

/** Where a style draws an element of the movement: by its order (`StyleMotion.map`), or in the same place. */
const placeIn = (order: readonly number[] | undefined, part: number) => order?.[part] ?? part;

/**
 * The movement on the drawing of another style, for the check to measure it as
 * it does the regular one. Elements only that style has go with the whole icon.
 */
export function movingIn(moving: Moving, drawing: string, order?: readonly number[]): Moving {
  const place = (part: number) => placeIn(order, part);
  return {
    ...moving,
    regular: drawing,
    count: elementLines(drawing).length,
    hide: moving.hide.map(place),
    tracks: moving.tracks.map((track) =>
      track.parts ? { ...track, parts: track.parts.map(place) } : track
    ),
  };
}

/** The element of the movement a style draws in a place; `undefined` for one only that style has. */
export function partAt(moving: Moving, place: number, order?: readonly number[]) {
  const parts = Array.from({ length: moving.count + moving.add.length }, (_, part) => part);
  return parts.find((part) => placeIn(order, part) === place);
}

/** The file and the regular drawing of a base icon. */
export interface Base {
  name: string;
  choreography: Choreography;
  regular: string;
}

/** The base a file names, when it has one, the drawing included. */
export function baseOf(
  choreography: Choreography,
  choreographies: ReadonlyMap<string, Choreography>,
  sources: ReadonlyMap<string, { regular?: string }>
): Base | undefined {
  const name = choreography.base;
  if (!name) return undefined;
  const file = choreographies.get(name);
  const regular = sources.get(name)?.regular;
  return file && regular !== undefined ? { name, choreography: file, regular } : undefined;
}

/** What the reviewer of a movement sees: its file, every drawing it plays on, and its base. */
export interface Movement {
  choreography: Choreography;
  drawings: StyleDrawings & { regular: string };
  base?: Base;
}

/** The movement of one icon, when it has a file and a regular drawing. */
export function movementOf(
  { name, tone, variants }: Pick<IconRecord, "name" | "tone" | "variants">,
  choreographies: ReadonlyMap<string, Choreography>,
  sources: ReadonlyMap<string, StyleDrawings & { regular?: string }>
): Movement | undefined {
  const choreography = choreographies.get(name);
  const { regular, sharp, filled } = sources.get(name) ?? {};
  if (!choreography || regular === undefined) return undefined;
  return {
    choreography,
    drawings: { regular, sharp, filled, tone, variants },
    base: baseOf(choreography, choreographies, sources),
  };
}

/**
 * The engine motion of one icon, from its file and drawings, and the trigger
 * it is made for. Throws on a problem the check reports.
 */
export function buildMotion(
  choreography: Choreography,
  drawings: StyleDrawings & { regular: string },
  base?: Base
): { engine: EngineChoreography; trigger: Trigger } {
  const { moving, problems } = resolveChoreography(choreography, drawings.regular, base);
  if (!moving) throw new Error(problems.map((problem) => problem.message).join("; "));
  return {
    engine: engineChoreography(moving, styleMotion(moving, drawings)),
    trigger: moving.trigger,
  };
}

/** Where a track turns and grows from, on the grid, for one element or the whole icon. */
function pivotOf(track: MovingTrack, shape?: Shape): [number, number] {
  if (track.origin !== "center") return track.origin ? parseOrigin(track.origin) : [12, 12];
  if (!shape) return [12, 12];
  const box = boxOf(shape);
  return [box.x, box.y];
}

function svgTransform(values: Values, [ox, oy]: [number, number]): string {
  return `translate(${values.x + ox} ${values.y + oy}) rotate(${values.rotate}) scale(${values.sx} ${values.sy}) translate(${-ox} ${-oy})`;
}

const mix = (a: Values, b: Values, t: number): Values => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
  rotate: a.rotate + (b.rotate - a.rotate) * t,
  sx: a.sx + (b.sx - a.sx) * t,
  sy: a.sy + (b.sy - a.sy) * t,
  opacity: a.opacity + (b.opacity - a.opacity) * t,
});

/** An SVG matrix: where a point goes, as [a, b, c, d, e, f]. */
export type Matrix = readonly [number, number, number, number, number, number];

const STAY: Matrix = [1, 0, 0, 1, 0, 0];

/** `svgTransform` in numbers. */
function matrixOf({ x, y, rotate, sx, sy }: Values, [ox, oy]: [number, number]): Matrix {
  const angle = (rotate * Math.PI) / 180;
  const [a, b] = [Math.cos(angle) * sx, Math.sin(angle) * sx];
  const [c, d] = [-Math.sin(angle) * sy, Math.cos(angle) * sy];
  return [a, b, c, d, x + ox - a * ox - c * oy, y + oy - b * ox - d * oy];
}

const times = ([a, b, c, d, e, f]: Matrix, [g, h, i, j, k, l]: Matrix): Matrix => [
  a * g + c * h,
  b * g + d * h,
  a * i + c * j,
  b * i + d * j,
  a * k + c * l + e,
  b * k + d * l + f,
];

/** Where an element of the drawing is on the screen, and how much it shows. */
export interface Drawn {
  matrix: Matrix;
  opacity: number;
}

/** The elements of the regular drawing, then the pieces and the extras. */
const shapesOf = (moving: Moving) => [...parseSvg(moving.regular).shapes, ...moving.add];

/**
 * Every element of the drawing at one moment, the pieces in the place of a
 * split one, with its own track and the one of the whole icon added up. With
 * `extras`, those too, with only their own when the whole icon leaves them behind.
 */
export function drawnAt(
  moving: Moving,
  values: readonly Values[],
  { extras = false, shapes = shapesOf(moving) }: { extras?: boolean; shapes?: Shape[] } = {}
): Map<number, Drawn> {
  const at = (track: number, shape?: Shape): Drawn => {
    const [own, value] = [moving.tracks[track], values[track]];
    if (!own || !value) return { matrix: STAY, opacity: 1 };
    return { matrix: matrixOf(value, pivotOf(own, shape)), opacity: value.opacity };
  };
  const whole = at(moving.tracks.findIndex((track) => !track.parts));
  const drawn = new Map<number, Drawn>();
  shapes.forEach((shape, part) => {
    const extra = part >= shapes.length - moving.extras;
    if (moving.hide.includes(part) || (extra && !extras)) return;
    const own = at(
      moving.tracks.findIndex((track) => track.parts?.includes(part)),
      shape
    );
    drawn.set(
      part,
      part >= shapes.length - moving.apart
        ? own
        : { matrix: times(whole.matrix, own.matrix), opacity: whole.opacity * own.opacity }
    );
  });
  return drawn;
}

/** At rest: where the static icon draws it. */
const atRest = ({ matrix, opacity }: Drawn) =>
  Math.abs(opacity - 1) < 1e-6 &&
  matrix.every((value, index) => Math.abs(value - (STAY[index] ?? 0)) < 1e-6);

/** Holds a frame until the next one, then jumps to it. */
const jumps = (easing: string | number | undefined) =>
  typeof easing === "string" && easing.replaceAll(" ", "") === "steps(1,end)";

/** The shortest way between two frames a screen shows, in ms: one image at 120 Hz. */
const SEEN = 8;

/** Whether a jump between two frames is not seen as one: the opacity switches in place, or both are hidden. */
const quietJump = (from: Values, to: Values) =>
  (from.opacity === 0 && to.opacity === 0) ||
  (["x", "y", "rotate", "sx", "sy"] as const).every((name) => from[name] === to[name]);

/** A curve from its even points, at `t` between 0 and 1. */
function along(points: readonly number[], t: number): number {
  const place = t * (points.length - 1);
  const index = Math.min(points.length - 2, Math.floor(place));
  const from = points[index] ?? 0;
  return from + ((points[index + 1] ?? 1) - from) * (place - index);
}

/** A step the check follows, with the curve of the spring that starts at it. */
interface Measured extends Moved {
  curve?: readonly number[];
}

/**
 * A track at one moment of the run. A calm easing only goes between its
 * steps; a spring is followed on its curve, past them; a jump waits.
 */
function valuesAt(steps: readonly Measured[], time: number): Values {
  const after = steps.findIndex((step) => step.offset >= time);
  const next = steps[after];
  const previous = steps[after - 1];
  if (!next) return steps.at(-1)?.values ?? valuesOf({});
  if (!previous || next.offset === previous.offset) return next.values;
  if (jumps(previous.easing) && time < next.offset) return previous.values;
  const t = (time - previous.offset) / (next.offset - previous.offset);
  return mix(previous.values, next.values, previous.curve ? along(previous.curve, t) : t);
}

/** How far apart the moments the check draws are, in ms, besides the steps and the points of the springs. */
const EVERY = 25;
const LEAST_SAMPLES = 24;

/** The regular drawing and the shapes the animated copy adds, with the split elements left out. */
export function movingDrawing(moving: Moving): string {
  const lines = moving.regular.trim().split("\n");
  const open = lines[0] ?? "";
  const close = lines.at(-1) ?? "</svg>";
  const body = lines
    .slice(1, -1)
    .map((line, index) => (moving.hide.includes(index) ? "  <g />" : line));
  const added = moving.add.map(
    (shape) =>
      `  <${shape.tag} ${orderedAttributes(shape)
        .map(([name, value]) => `${name}="${value}"`)
        .join(" ")} />`
  );
  return [open, ...body, ...added, close].join("\n");
}

/** One moment the check draws: a time of the run, the way to the pose of `active` or the pose, with where each track is. */
export interface Moment {
  time: number | "to pose" | "pose";
  values: Values[];
}

/** How many moments the check draws on the way to the pose: the points of a spring. */
const POSE_SAMPLES = 36;

/** Every moment the check draws: even samples of the run, each step, and the way to the pose when there is one. */
export function choreographyMoments(moving: Moving): Moment[] {
  const timelines = moving.tracks.map((track) =>
    timeline(track).map((step): Measured =>
      typeof step.easing === "number" ? { ...step, curve: springPoints(step.easing) } : step
    )
  );
  const samples = Math.max(LEAST_SAMPLES, Math.ceil(moving.duration / EVERY));
  const times = new Set<number>(Array.from({ length: samples + 1 }, (_, step) => step / samples));
  for (const steps of timelines) {
    steps.forEach(({ offset, values, curve }, index) => {
      times.add(offset);
      const next = steps[index + 1];
      // A hold has a curve too, and goes nowhere.
      if (!curve || !next || next.values === values) return;
      curve.forEach((_, point) =>
        times.add(offset + ((next.offset - offset) * point) / (curve.length - 1))
      );
    });
  }
  const moments: Moment[] = [...times]
    .sort((a, b) => a - b)
    .map((time) => ({
      time,
      values: moving.tracks.map((_, index) => valuesAt(timelines[index] ?? [], time)),
    }));
  if (moving.tracks.every((track) => track.pose)) {
    // `active` takes the last leg of the run: a spring goes past the pose too.
    const legs = moving.tracks.map((track, index) => {
      const { values: rest = valuesOf({}), easing, curve } = timelines[index]?.at(-1) ?? {};
      return { rest, pose: valuesOf(track.pose ?? {}), jump: jumps(easing), curve };
    });
    for (let point = 1; point <= POSE_SAMPLES; point++) {
      const t = point / POSE_SAMPLES;
      moments.push({
        time: point === POSE_SAMPLES ? "pose" : "to pose",
        values: legs.map(({ rest, pose, jump, curve }) =>
          t === 1 ? pose : jump ? rest : mix(rest, pose, curve ? along(curve, t) : t)
        ),
      });
    }
  }
  return moments;
}

/** What moves at one moment: the whole icon without its extras, each element by its index, and how much each extra shows. */
export interface Placed {
  whole?: string;
  each: Map<number, string>;
  faded: Map<number, number>;
}

/** The SVG transform of the whole icon and of each moved element at one moment. */
export function placedAt(moving: Moving, moment: Moment): Placed {
  const shapes = [...parseSvg(moving.regular).shapes, ...moving.add];
  const placed: Placed = {
    each: new Map(),
    // Extras rest hidden: one that no track moves does not show.
    faded: new Map(
      Array.from({ length: moving.extras }, (_, index) => [shapes.length - 1 - index, 0])
    ),
  };
  moving.tracks.forEach((track, index) => {
    const values = moment.values[index];
    if (!values) return;
    if (!track.parts) placed.whole = svgTransform(values, pivotOf(track));
    for (const part of track.parts ?? []) {
      placed.each.set(part, svgTransform(values, pivotOf(track, shapes[part])));
      if (track.extra) placed.faded.set(part, Math.max(0, Math.min(1, values.opacity)));
    }
  });
  return placed;
}

/** The farthest the ink goes past the box at any moment of the run, or in the pose. */
export function choreographyReach(moving: Moving): number {
  const drawing = movingDrawing(moving);
  const far = choreographyMoments(moving).map((moment) => {
    const { whole, each, faded } = placedAt(moving, moment);
    return reach(posed(drawing, whole, each, faded, moving.apart));
  });
  return Math.max(0, ...far);
}

/**
 * A1 to A5 for an animation by hand: the file goes with the record, the parts
 * are in the drawing (A1, A2), the ink stays within reach (A3), the timing is
 * one the engine plays as written (A4), and extras, pieces, the base and the
 * styles are found (A5). The schema checks the format.
 */
export function choreographyProblems(
  record: IconRecord,
  regular: string,
  choreography: Choreography | undefined,
  base?: Base,
  drawings: StyleDrawings = {}
): Problem[] {
  const problems: Problem[] = [];
  const report = (rule: string, message: string) => problems.push({ rule, message });
  const file = `${MOTION_FOLDER}/${record.name}.json`;
  if (record.archetype !== "custom") {
    if (choreography) report("A1", `${file} only moves an icon with "archetype": "custom"`);
    if (record.partsHash) report("A1", "partsHash does nothing without an animation by hand");
    return problems;
  }
  if (!choreography) {
    report("A1", `custom needs ${file}: its movement`);
    return problems;
  }

  const { moving, problems: found } = resolveChoreography(choreography, regular, base);
  problems.push(...found);
  if (!moving) return problems;

  // Two tracks may end away from rest and draw the static icon together.
  const ends = moving.tracks.map((track) => valuesOf(track.frames.at(-1) ?? {}));
  const awayIn = (drawing: Moving) =>
    [...drawnAt(drawing, ends)].flatMap(([part, at]) => (atRest(at) ? [] : [part]));
  const away = awayIn(moving);
  const seen = new Set<number>();
  let wholeTracks = 0;
  moving.tracks.forEach((track, index) => {
    const name = `track ${index}`;
    if (!track.parts) wholeTracks++;
    for (const part of track.parts ?? []) {
      if (seen.has(part)) report("A1", `part ${part} is in two tracks: the second one would win`);
      seen.add(part);
    }
    if (track.origin !== undefined && track.origin !== "center") {
      const [x, y] = parseOrigin(track.origin);
      if (![x, y].every((value) => Number.isFinite(value) && value >= 0 && value <= 24)) {
        report("A1", `${name} origin "${track.origin}" is not "x y" on the 24 grid`);
      }
    }
    const [start, end] = track.at ?? [0, 1];
    if (!(start >= 0 && start < end && end <= 1)) {
      report("A1", `${name} at [${start}, ${end}] is not a part of the run`);
    }
    const places = offsets(track.frames);
    if (
      places.some(
        (place, at) => place < 0 || place > 1 || (at > 0 && place < (places[at - 1] ?? 0))
      )
    ) {
      report("A1", `${name} offsets go from 0 to 1, in order`);
    }
    const frames = track.frames.map((frame) => valuesOf(frame));
    const twice = places.findIndex((place, at) => {
      const [from, to] = [frames[at - 1], frames[at]];
      return from && to && place === places[at - 1] && !quietJump(from, to);
    });
    if (twice > 0) {
      report(
        "A4",
        `${name} jumps in sight from frame ${twice - 1} to ${twice}: they are at the same offset`
      );
    }
    const run = (end - start) * moving.duration;
    const short = places.findIndex((place, at) => {
      const [from, to] = [frames[at - 1], frames[at]];
      const leg = (place - (places[at - 1] ?? 0)) * run;
      return from && to && leg > 0 && leg < SEEN - 1e-6 && !quietJump(from, to);
    });
    if (short > 0) {
      report(
        "A4",
        `${name} jumps in sight from frame ${short - 1} to ${short}: they are less than ${SEEN} ms apart, and no screen shows the way`
      );
    }
    const last = track.frames.at(-1);
    const rest = ends[index] ?? valuesOf({});
    if (track.extra) {
      if (rest.opacity !== 0) {
        report("A1", `${name} ends with its extras showing: they rest hidden, at opacity 0`);
      }
    } else if (
      !atRest({ matrix: matrixOf(rest, [12, 12]), opacity: rest.opacity }) &&
      (track.parts?.some((part) => away.includes(part)) ?? away.length > 0)
    ) {
      report(
        "A1",
        `${name} ends away from the static icon: its last frame is the icon at rest, together with the track of the whole icon`
      );
    }
    if (last?.easing !== undefined) {
      report("A4", `${name} has an easing on its last frame, which goes nowhere: put it before`);
    }
    if (track.spring && track.frames.at(-2)?.easing !== undefined) {
      report("A4", `${name} has an easing and a spring on the way to its last frame: one of them`);
    }
    const seenJump = track.frames.findIndex((frame, at) => {
      const [from, to] = [frames[at], frames[at + 1]];
      if (!from || !to || (track.spring && at === frames.length - 2)) return false;
      return jumps(frame.easing ?? track.easing) && !quietJump(from, to);
    });
    if (seenJump >= 0) {
      report(
        "A4",
        `${name} jumps in sight from frame ${seenJump} to ${seenJump + 1}: steps(1, end) switches the opacity in place, or moves what is at opacity 0 in both`
      );
    }
    // `active` goes to the pose with the easing of the last leg.
    const lastLeg = track.spring ? undefined : (track.frames.at(-2)?.easing ?? track.easing);
    if (track.pose && jumps(lastLeg) && !quietJump(rest, valuesOf(track.pose))) {
      report(
        "A4",
        `${name} jumps in sight to its pose: active takes the easing of the last leg, steps(1, end)`
      );
    }
    for (const own of new Set([track.easing, ...track.frames.map((frame) => frame.easing)])) {
      if (own === undefined || calmEasing(own) || jumps(own)) continue;
      report(
        "A4",
        `${name} easing "${own}": a keyword or a cubic-bezier from 0 to 1; a spring may overshoot`
      );
    }
    if (track.spring && !(track.spring in SPRINGS)) {
      report("A4", `${name} spring "${track.spring}": ${Object.keys(SPRINGS).join(", ")}`);
    }
  });
  // A part turns on its own middle, which another drawing may have elsewhere.
  if (away.length === 0) {
    const styles = styleMotion(moving, { variants: record.variants, ...drawings });
    for (const style of ["sharp", "filled"] as const) {
      const drawing = drawings[style];
      if (drawing === undefined || styles.still.includes(style) || styles.own?.[style]) continue;
      const order = styles.map[style];
      const [place] = awayIn(movingIn(moving, drawing, order));
      if (place === undefined) continue;
      const part = partAt(moving, place, order);
      report(
        "A1",
        part === undefined
          ? `element ${place} of ${style} ends away from the static icon: the regular drawing does not have it, so only the track of the whole icon moves it; say "${style}": "static"`
          : `part ${part} ends away from the static icon in ${style}, where its middle is elsewhere: give its track an origin, or say "${style}": "static"`
      );
    }
  }
  if (wholeTracks > 1) report("A1", "two tracks move the whole icon: the second one would win");
  const withPose = moving.tracks.filter((track) => track.pose).length;
  if (withPose > 0 && withPose < moving.tracks.length) {
    report("A1", "some tracks have a pose and others not: active would only play a run");
  }

  const firstExtra = moving.count + moving.add.length - moving.extras;
  for (let extra = 0; extra < moving.extras; extra++) {
    if (!seen.has(firstExtra + extra))
      report("A5", `extra ${extra} is in no track: it never shows`);
  }

  for (const style of OWN_STYLES) {
    if (!isOwn(moving.variants[style])) continue;
    if (!record.variants.includes(style)) {
      report("A5", `the ${style} movement does nothing: the icon has no ${style}`);
      continue;
    }
    const own = ownMovement(moving, drawings, style);
    if (!own) continue;
    const { file: movement, drawing } = own;
    const read = resolveChoreography(movement, drawing).moving;
    const summed = read ? movedParts(read) : [];
    // The approval covers the drawing of the style: there is no hash to keep in the record.
    const parts = summed.length > 0 ? partsHash(drawing, summed) : undefined;
    const icon = { ...record, partsHash: parts };
    for (const { rule, message } of choreographyProblems(icon, drawing, movement)) {
      report(rule, `in ${style}, ${message}`);
    }
  }
  for (const [style, rule] of Object.entries(moving.variants)) {
    if (!Array.isArray(rule)) continue;
    if (style !== "sharp" && style !== "filled") {
      report("A5", `${style} draws the regular elements: it takes "auto" or "static"`);
    } else if (!record.variants.includes(style)) {
      report("A5", `the ${style} order does nothing: the icon has no ${style}`);
    } else if (rule.length !== moving.count) {
      report(
        "A5",
        `the ${style} order lists ${rule.length} elements: the regular drawing has ${moving.count}`
      );
    } else if (moving.hide.length > 0) {
      report(
        "A5",
        `the ${style} order does not go with split: the pieces are of the regular drawing`
      );
    } else {
      const drawing = drawings[style];
      const size = drawing === undefined ? moving.count : elementLines(drawing).length;
      const missing = rule.find((index) => index >= size);
      const moved = movedParts(moving).map((part) => rule[part] ?? part);
      const twice = moved.find((index, at) => moved.indexOf(index) !== at);
      if (missing !== undefined) {
        report("A5", `the ${style} order names element ${missing}: that drawing has ${size}`);
      } else if (twice !== undefined) {
        report("A5", `the ${style} order moves element ${twice} twice`);
      }
    }
  }

  const parts = movedParts(moving);
  if (parts.length > 0) {
    const expected = partsHash(regular, parts);
    if (record.partsHash !== expected) {
      report(
        "A2",
        `the drawing changed and partsHash did not: check the parts in ${file}; if they are right, set partsHash to "${expected}"`
      );
    }
  } else if (record.partsHash) {
    report("A1", "partsHash does nothing when no track moves parts");
  }

  const { duration, easing, cycle } = moving;
  if (duration < DURATION[0] || duration > DURATION[1]) {
    report("A4", `duration ${duration} ms: one run takes ${DURATION[0]} to ${DURATION[1]} ms`);
  }
  if (cycle < CYCLE[0] || cycle > CYCLE[1]) {
    report("A4", `cycle ${cycle} ms: one loop takes ${CYCLE[0]} to ${CYCLE[1]} ms`);
  }
  if (choreography.version === 2 && cycle < duration) {
    report(
      "A4",
      `cycle ${cycle} ms is shorter than the run of ${duration} ms: a loop plays it whole`
    );
  }
  if (!calmEasing(easing)) {
    report(
      "A4",
      `easing "${easing}": use a keyword or a cubic-bezier with every value from 0 to 1`
    );
  }
  if (problems.length > 0) return problems;

  const far = choreographyReach(moving);
  if (far > MAX_REACH + 0.05) {
    report(
      "A3",
      `custom takes the ink ${far.toFixed(2)} units past the box; the limit is ${MAX_REACH}`
    );
  }
  return problems;
}
