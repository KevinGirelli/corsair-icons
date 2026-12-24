/**
 * The animations by hand of Nível 2: `"archetype": "custom"` in the record, and
 * the movement in `icons/motion/<name>.json`. The build turns each file into
 * the frames the engine plays; the check measures them. An icon without one
 * has no animated copy.
 * CONTRIBUTING.md explains the format and the rules (A1 to A4).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import type { IconRecord } from "./manifest.ts";
import { elementLines, MAX_REACH, parseOrigin, partsHash, posed, reach } from "./motion.ts";
import { paintedBox, parseSvg, type Shape } from "./svg.ts";

export const MOTION_FOLDER = "icons/motion";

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

export interface Track {
  /** Elements of the regular drawing, by index. Without them, the whole icon. */
  parts?: number[];
  /** The pivot on the 24 grid as "x y", or "center": each part on its own middle. Defaults to "12 12". */
  origin?: string;
  /** When the track plays, as a share of the run: [start, end]. Defaults to [0, 1]. */
  at?: [number, number];
  /** Starts anywhere and ends at rest. */
  frames: Step[];
  /** Where `active` stays. */
  pose?: Step;
}

/** The text of `icons/motion/<name>.json`. */
export interface Choreography {
  $schema?: string;
  /** What the preview on the site uses and the docs recommend. */
  trigger: Trigger;
  /** One run, in ms. */
  duration: number;
  /** A CSS easing between each two frames: a keyword or a `cubic-bezier` that does not overshoot. */
  easing: string;
  /** One cycle of `loop`, in ms. Defaults to three runs. */
  cycle?: number;
  tracks: Track[];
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
}

/** What the generated component passes to the engine. */
export interface EngineChoreography {
  duration: number;
  easing: string;
  cycle: number;
  tracks: EngineTrack[];
  /** Styles whose drawing does not line up with the parts: there the icon stays still. */
  still?: string[];
  /** The elements `duotone` paints behind, when one of them is a part that moves. */
  tone?: number[];
}

export const DURATION = [150, 600] as const;
export const CYCLE = [800, 2000] as const;
const KEYWORDS = ["linear", "ease", "ease-in", "ease-out", "ease-in-out"];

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
    if (!file.endsWith(".json")) continue;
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

const cycleOf = (choreography: Choreography) =>
  choreography.cycle ?? Math.min(CYCLE[1], Math.max(CYCLE[0], choreography.duration * 3));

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

interface Values {
  x: number;
  y: number;
  rotate: number;
  sx: number;
  sy: number;
  opacity: number;
}

const valuesOf = (step: Step): Values => {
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

const atRest = (values: Values) =>
  values.x === 0 &&
  values.y === 0 &&
  values.rotate % 360 === 0 &&
  values.sx === 1 &&
  values.sy === 1 &&
  values.opacity === 1;

/** Each step of a track with its place in the whole run, held before and after the track. */
function timeline(track: Track): { offset: number; values: Values }[] {
  const [start, end] = track.at ?? [0, 1];
  const places = offsets(track.frames);
  const steps = track.frames.map((frame, index) => ({
    offset: start + (places[index] ?? 0) * (end - start),
    values: valuesOf(frame),
  }));
  const first = steps[0];
  const last = steps.at(-1);
  if (first && first.offset > 0) steps.unshift({ offset: 0, values: first.values });
  if (last && last.offset < 1) steps.push({ offset: 1, values: last.values });
  return steps;
}

const round = (value: number) => Math.round(value * 10_000) / 10_000;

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

/**
 * The frames the engine plays: one timeline per track, all as long as the run.
 * `still` lists the styles where the icon does not move (`stillStyles`), and
 * `tone` the elements `duotone` paints behind, which follow the parts they copy.
 */
export function engineChoreography(
  choreography: Choreography,
  still: readonly string[] = [],
  tone: readonly number[] = []
): EngineChoreography {
  const parts = movedParts(choreography);
  return {
    duration: choreography.duration,
    easing: choreography.easing,
    cycle: cycleOf(choreography),
    tracks: choreography.tracks.map((track) => {
      const origin = originOf(track.origin);
      return {
        ...(track.parts ? { parts: track.parts } : {}),
        ...(origin ? { origin } : {}),
        run: timeline(track).map(({ offset, values }) => compactFrame(offset, values)),
        ...(track.pose ? { pose: compactFrame(1, valuesOf(track.pose)) } : {}),
      };
    }),
    ...(still.length > 0 ? { still: [...still] } : {}),
    ...(tone.some((index) => parts.includes(index)) ? { tone: [...tone] } : {}),
  };
}

/** How far the middle of an element may move from one style to the other and still be the same part. */
const LINED_UP = 2;

const middleOf = (shape: Shape): [number, number] => {
  const box = paintedBox([shape], 0);
  return [(box.minX + box.maxX) / 2, (box.minY + box.maxY) / 2];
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
    const [ax, ay] = middleOf(a);
    const [bx, by] = middleOf(b);
    return Math.hypot(ax - bx, ay - by) <= LINED_UP;
  });
}

/**
 * The styles with their own drawing whose elements do not line up with the
 * parts of the regular one. The weights and duotone draw the regular shapes,
 * and a movement of the whole icon works in every style.
 */
export function stillStyles(
  choreography: Choreography,
  drawings: { regular: string; sharp?: string; filled?: string }
): string[] {
  const parts = movedParts(choreography);
  if (parts.length === 0) return [];
  return (["sharp", "filled"] as const).filter((style) => {
    const drawing = drawings[style];
    return drawing !== undefined && !linedUp(drawings.regular, drawing, parts);
  });
}

/** Where a track turns and grows from, on the grid, for one element or the whole icon. */
function pivotOf(track: Track, regular: string, part?: number): [number, number] {
  if (track.origin !== "center") return track.origin ? parseOrigin(track.origin) : [12, 12];
  if (part === undefined) return [12, 12];
  const shape = parseSvg(regular).shapes[part];
  if (!shape) return [12, 12];
  const box = paintedBox([shape], 0);
  return [(box.minX + box.maxX) / 2, (box.minY + box.maxY) / 2];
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

/** A track at one moment of the run, as a calm easing can only go between its steps. */
function valuesAt(steps: { offset: number; values: Values }[], time: number): Values {
  const after = steps.findIndex((step) => step.offset >= time);
  const next = steps[after];
  const previous = steps[after - 1];
  if (!next) return steps.at(-1)?.values ?? valuesOf({});
  if (!previous || next.offset === previous.offset) return next.values;
  return mix(
    previous.values,
    next.values,
    (time - previous.offset) / (next.offset - previous.offset)
  );
}

/** How many moments of a run the check draws, besides the steps themselves. */
const SAMPLES = 24;

/** The farthest the ink goes past the box at any moment of the run, or in the pose. */
export function choreographyReach(regular: string, choreography: Choreography): number {
  const timelines = choreography.tracks.map(timeline);
  const times = new Set<number>(Array.from({ length: SAMPLES + 1 }, (_, step) => step / SAMPLES));
  for (const steps of timelines) for (const { offset } of steps) times.add(offset);

  const drawing = (pick: (index: number) => Values | undefined) => {
    let whole: string | undefined;
    const each = new Map<number, string>();
    choreography.tracks.forEach((track, index) => {
      const values = pick(index);
      if (!values) return;
      if (!track.parts) whole = svgTransform(values, pivotOf(track, regular));
      for (const part of track.parts ?? []) {
        each.set(part, svgTransform(values, pivotOf(track, regular, part)));
      }
    });
    return posed(regular, whole, each);
  };

  const moments = [...times].map((time) =>
    drawing((index) => valuesAt(timelines[index] ?? [], time))
  );
  if (choreography.tracks.every((track) => track.pose)) {
    moments.push(drawing((index) => valuesOf(choreography.tracks[index]?.pose ?? {})));
  }
  return Math.max(0, ...moments.map(reach));
}

/** Every part the tracks move, in order: what `partsHash` sums up. */
export const movedParts = (choreography: Choreography): number[] =>
  [...new Set(choreography.tracks.flatMap((track) => track.parts ?? []))].sort((a, b) => a - b);

/**
 * A1 to A4 for an animation by hand: the file goes with the record, the
 * parts are in the drawing (A1, A2), the ink stays within reach (A3), and the
 * timing is one the engine plays as written (A4). The schema checks the format.
 */
export function choreographyProblems(
  record: IconRecord,
  regular: string,
  choreography: Choreography | undefined
): { rule: string; message: string }[] {
  const problems: { rule: string; message: string }[] = [];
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

  const count = elementLines(regular).length;
  const seen = new Set<number>();
  let wholeTracks = 0;
  choreography.tracks.forEach((track, index) => {
    const name = `track ${index}`;
    if (!track.parts) wholeTracks++;
    for (const part of track.parts ?? []) {
      if (part >= count)
        report("A1", `${name} moves part ${part}: the drawing has ${count} elements`);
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
    const last = track.frames.at(-1);
    if (last && !atRest(valuesOf(last))) {
      report("A1", `${name} ends away from the static icon: its last frame is the icon at rest`);
    }
  });
  if (wholeTracks > 1) report("A1", "two tracks move the whole icon: the second one would win");
  const withPose = choreography.tracks.filter((track) => track.pose).length;
  if (withPose > 0 && withPose < choreography.tracks.length) {
    report("A1", "some tracks have a pose and others not: active would only play a run");
  }

  const parts = movedParts(choreography);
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

  const { duration, easing } = choreography;
  const cycle = cycleOf(choreography);
  if (duration < DURATION[0] || duration > DURATION[1]) {
    report("A4", `duration ${duration} ms: one run takes ${DURATION[0]} to ${DURATION[1]} ms`);
  }
  if (cycle < CYCLE[0] || cycle > CYCLE[1]) {
    report("A4", `cycle ${cycle} ms: one loop takes ${CYCLE[0]} to ${CYCLE[1]} ms`);
  }
  if (!calmEasing(easing)) {
    report(
      "A4",
      `easing "${easing}": use a keyword or a cubic-bezier with every value from 0 to 1`
    );
  }
  if (problems.length > 0) return problems;

  const far = choreographyReach(regular, choreography);
  if (far > MAX_REACH + 0.05) {
    report(
      "A3",
      `custom takes the ink ${far.toFixed(2)} units past the box; the limit is ${MAX_REACH}`
    );
  }
  return problems;
}
