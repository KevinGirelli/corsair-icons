/**
 * What the check measures of the quality of an animation by hand, past the
 * limits of A1 to A5: its weight (A7), parts that touch while they move (A8),
 * movement too small to see (A9), the pulse any icon could have (A10), lines
 * stretched one way (A11) and styles that stay still without saying so (A12).
 * The design review judges the rest by eye.
 *
 * The numbers come from the movement plan v2 and wait for the motion guide;
 * CONTRIBUTING.md lists them.
 */
import { gzipSync } from "node:zlib";

import {
  choreographyMoments,
  drawnAt,
  engineChoreography,
  movingDrawing,
  placedAt,
  resolveChoreography,
  styleMotion,
  type Choreography,
  type Drawn,
  type EngineChoreography,
  type Matrix,
  type Moment,
  type Movement,
  type Moving,
  type StyleMotion,
  type Values,
} from "./choreography.ts";
import { inkOf, settled } from "./ink.ts";
import { directionsOf, isDot } from "./split.ts";
import { parseSvg } from "./svg.ts";

export const QUALITY = {
  /** Most bytes of movement per icon, with gzip. */
  bytes: 600,
  /** Most tracks as written, and frames per track. */
  tracks: 6,
  frames: 8,
  /** Least room between parts that are apart at rest, in units of the grid. */
  gap: 0.5,
  /** Least movement a track shows at 24 px: units, degrees, a share of the size, or of the opacity. */
  move: 1,
  turn: 6,
  grow: 0.08,
  fade: 0.5,
  /** Most a stretch may thicken a line one way more than another. */
  stretch: 1.25,
  /** Most a small solid dot may stretch one way more than another: 1.25 over 0.75. */
  dot: 5 / 3,
} as const;

type Finding = { rule: string; message: string };

/** The bytes of one icon's movement in a bundle, with gzip. */
export function motionBytes(engine: EngineChoreography): number {
  return gzipSync(JSON.stringify(engine), { level: 9 }).length;
}

/** A7: the movement of one icon stays small. */
export function weightFindings(moving: Moving, engine: EngineChoreography): Finding[] {
  const findings: Finding[] = [];
  const bytes = motionBytes(engine);
  if (bytes > QUALITY.bytes) {
    findings.push({
      rule: "A7",
      message: `the movement takes ${(bytes / 1000).toFixed(2)} KB with gzip; the limit is ${(QUALITY.bytes / 1000).toFixed(2)} KB`,
    });
  }
  if (moving.written > QUALITY.tracks) {
    findings.push({
      rule: "A7",
      message: `${moving.written} tracks; at most ${QUALITY.tracks}: a stagger moves many parts in one`,
    });
  }
  moving.tracks.forEach((track, index) => {
    if (track.frames.length > QUALITY.frames) {
      findings.push({
        rule: "A7",
        message: `track ${index} has ${track.frames.length} frames; at most ${QUALITY.frames}`,
      });
    }
  });
  return findings;
}

/** Pixels per unit: fine enough to report a gap from 0.4 on, and never one of 0.5. */
const SCALE = 10;
const PAD = 5;
const SIDE = (24 + 2 * PAD) * SCALE;

/** The ink of one element at one moment, as wide as its line and half the gap each side. */
const elementInk = (open: string, line: string, transform: string | undefined): Uint8Array =>
  inkOf(
    [open, transform ? `<g transform="${transform}">${line}</g>` : line, "</svg>"].join("\n"),
    SIDE
  );

/** How many pixels two inks share. */
function shared(a: Uint8Array, b: Uint8Array): number {
  let count = 0;
  for (let at = 0; at < a.length; at++) if (a[at] && b[at]) count++;
  return count;
}

/** Past a pixel or two of soft edge. */
const TOUCHING = 2;
/** Below this opacity a shape does not show, so it does not touch, or look stretched. */
const SHOWS = 0.2;

const when = (time: Moment["time"]) =>
  time === "pose"
    ? "in the pose"
    : time === "to pose"
      ? "on the way to the pose"
      : `at ${Math.round(time * 100)}% of the run`;

/**
 * A8: two parts that are apart at rest keep room between them at every moment,
 * unless a track says `touch`. Each line is drawn half the gap wider each side:
 * where two of them meet, the room is less than the gap.
 */
export async function collisionFindings(moving: Moving): Promise<Finding[]> {
  const lines = movingDrawing(moving).trim().split("\n");
  const close = lines.pop();
  const open = (lines.shift() ?? "")
    .replace('viewBox="0 0 24 24"', `viewBox="${-PAD} ${-PAD} ${24 + 2 * PAD} ${24 + 2 * PAD}"`)
    .replace('stroke-width="2"', `stroke-width="${2 + QUALITY.gap}"`)
    .replaceAll("currentColor", "#000");
  if (close === undefined) return [];
  const hidden = new Set(moving.hide);
  const elements = lines.map((_, index) => index).filter((index) => !hidden.has(index));
  const moved = new Set(moving.tracks.flatMap((track) => track.parts ?? []));
  const touch = new Set(moving.tracks.flatMap((track) => (track.touch ? (track.parts ?? []) : [])));

  const rest = new Map(
    elements.map((index) => [index, elementInk(open, lines[index] ?? "", undefined)])
  );
  // The extras stay where they are when the whole icon moves, so they can meet the drawing.
  const isExtra = (index: number) => index >= lines.length - moving.extras;
  const pairs: [number, number][] = [];
  for (const a of elements) {
    for (const b of elements) {
      if (b <= a || (!moved.has(a) && !moved.has(b))) continue;
      if (touch.has(a) || touch.has(b)) continue;
      // Close or joined at rest: the drawing made them so.
      if (shared(rest.get(a) ?? new Uint8Array(), rest.get(b) ?? new Uint8Array()) > 0) continue;
      pairs.push([a, b]);
    }
  }
  if (pairs.length === 0) return [];

  const findings: Finding[] = [];
  const found = new Set<string>();
  for (const moment of choreographyMoments(moving)) {
    await settled();
    const { whole, each } = placedAt(moving, moment);
    const drawn = drawnAt(moving, moment.values);
    const unseen = new Set(
      moving.tracks.flatMap((track, index) =>
        (moment.values[index]?.opacity ?? 1) < SHOWS ? (track.parts ?? []) : []
      )
    );
    for (const [part, { opacity }] of drawn) if (opacity < SHOWS) unseen.add(part);
    const ink = new Map<string, Uint8Array>();
    const inkAt = (index: number, withWhole: boolean) => {
      const transform = [withWhole && !isExtra(index) ? whole : undefined, each.get(index)]
        .filter((text) => text !== undefined)
        .join(" ");
      const key = `${index} ${transform}`;
      let value = ink.get(key);
      if (!value) {
        value = transform
          ? elementInk(open, lines[index] ?? "", transform)
          : (rest.get(index) ?? new Uint8Array());
        ink.set(key, value);
      }
      return value;
    };
    for (const [a, b] of pairs) {
      const key = `${a} ${b}`;
      if (found.has(key)) continue;
      // What does not show cannot touch anything.
      if (unseen.has(a) || unseen.has(b)) continue;
      // Two drawn parts keep their distance as the whole icon moves; it only grows and shrinks.
      const withWhole = isExtra(a) !== isExtra(b);
      if (shared(inkAt(a, withWhole), inkAt(b, withWhole)) <= TOUCHING) continue;
      found.add(key);
      findings.push({
        rule: "A8",
        message: `parts ${a} and ${b} come within ${QUALITY.gap} of each other ${when(moment.time)}: keep them apart, or say "touch": true on the track`,
      });
    }
  }
  return findings;
}

/** How far each track goes from rest at any moment. */
function extentOf(moving: Moving): { move: number; turn: number; grow: number; fade: number }[] {
  const extents = moving.tracks.map(() => ({ move: 0, turn: 0, grow: 0, fade: 0 }));
  for (const { values } of choreographyMoments(moving)) {
    values.forEach((value: Values, index) => {
      const extent = extents[index];
      const track = moving.tracks[index];
      if (!extent || !track) return;
      extent.move = Math.max(extent.move, Math.hypot(value.x, value.y));
      extent.turn = Math.max(extent.turn, Math.abs(value.rotate));
      extent.grow = Math.max(extent.grow, Math.abs(value.sx - 1), Math.abs(value.sy - 1));
      // An extra rests hidden: showing it is its movement.
      extent.fade = Math.max(extent.fade, track.extra ? value.opacity : 1 - value.opacity);
    });
  }
  return extents;
}

/** A9: every track moves enough to see at 24 px. */
export function perceptibleFindings(moving: Moving): Finding[] {
  return extentOf(moving).flatMap(({ move, turn, grow, fade }, index) =>
    [
      [move, QUALITY.move],
      [turn, QUALITY.turn],
      [grow, QUALITY.grow],
      [fade, QUALITY.fade],
      // 1 - 0.92 is a hair under 0.08.
    ].some(([value = 0, least = 0]) => value >= least - 1e-9)
      ? []
      : [
          {
            rule: "A9",
            message: `track ${index} barely moves: ${move.toFixed(2)} units, ${turn.toFixed(1)}°, ${Math.round(grow * 100)}% of its size, ${Math.round(fade * 100)}% of its opacity; at 24 px it needs ${QUALITY.move} unit, ${QUALITY.turn}°, ${QUALITY.grow * 100}% of its size or ${QUALITY.fade * 100}% of its opacity`,
          },
        ]
  );
}

/** Whether everything only grows and fades, all alike, each around a point that stays. */
function growsInPlace(moments: readonly ReadonlyMap<number, Drawn>[]): boolean {
  const pivots = new Map<number, [x: number, y: number]>();
  const same = (a: number, b: number) => Math.abs(a - b) < 1e-3;
  return moments.every((drawn) => {
    const [first] = drawn.values();
    return [...drawn].every(([part, { matrix, opacity }]) => {
      const [a, b, c, d, e, f] = matrix;
      if (!same(a, d) || !same(b, 0) || !same(c, 0)) return false;
      if (!same(a, first?.matrix[0] ?? 1) || !same(opacity, first?.opacity ?? 1)) return false;
      if (Math.abs(1 - a) < 0.01) return Math.hypot(e, f) < 0.25;
      const pivot: [number, number] = [e / (1 - a), f / (1 - a)];
      const [x, y] = pivots.get(part) ?? pivot;
      pivots.set(part, [x, y]);
      // What the point moved on the screen, not where the sum puts it.
      return Math.hypot(pivot[0] - x, pivot[1] - y) * Math.abs(1 - a) < 0.05;
    });
  });
}

/**
 * A10: the movement is not only the whole icon growing and fading, the pulse
 * any icon could have. Tracks that name every element and move them all alike
 * are the whole icon too, however the file writes it, and so are tracks that
 * undo each other. A move while nothing shows is no movement.
 */
export function genericFindings(moving: Moving): Finding[] {
  if (moving.tracks.length === 0 || moving.tracks.some((track) => track.extra)) return [];
  const drawn = Array.from({ length: moving.count + moving.add.length }, (_, index) => index)
    // Without the extras, and with the pieces of a split element in its place.
    .slice(0, moving.count + moving.add.length - moving.extras)
    .filter((index) => !moving.hide.includes(index));
  const moved = new Set(moving.tracks.flatMap((track) => track.parts ?? drawn));
  if (drawn.some((index) => !moved.has(index))) return [];
  const seen = choreographyMoments(moving)
    .map(({ values }) => ({ values, drawn: drawnAt(moving, values) }))
    .filter(({ drawn }) => [...drawn.values()].some(({ opacity }) => opacity >= SHOWS));
  const alike = seen.every(({ values }) => {
    const [first] = values;
    return values.every(
      ({ x, y, rotate, sx, sy, opacity }) =>
        x === 0 &&
        y === 0 &&
        rotate === 0 &&
        Math.abs(sx - sy) < 1e-9 &&
        Math.abs(sx - (first?.sx ?? 1)) < 1e-9 &&
        Math.abs(opacity - (first?.opacity ?? 1)) < 1e-9
    );
  });
  if (!alike && !growsInPlace(seen.map(({ drawn }) => drawn))) return [];
  return [
    {
      rule: "A10",
      message:
        "the only movement is the whole icon growing or fading: any icon could have it; move the parts that say what the icon is",
    },
  ];
}

/**
 * The movement in a form that leaves out which parts move: two icons with the
 * same one move the same way. For the warning of A10.
 */
export function motionShape(engine: EngineChoreography): string {
  return JSON.stringify([
    engine.duration,
    engine.tracks.map((track) => [
      track.parts?.length ?? 0,
      track.origin === "center" ? "center" : track.origin ? "point" : "",
      track.run,
      track.pose ?? null,
      track.easing ?? null,
    ]),
  ]);
}

/**
 * How much thicker a line gets where it is thickest than where it is thinnest,
 * under a matrix: a line running along `direction` is `|det| / |matrix × direction|`
 * as thick as before. A line along the stretch keeps its width.
 */
function unevenness(
  directions: readonly (readonly [number, number])[],
  [a, b, c, d]: Matrix
): number {
  const area = Math.abs(a * d - b * c);
  const widths = directions.map(([x, y]) => {
    const along = Math.hypot(a * x + c * y, b * x + d * y);
    return along < 1e-9 ? 0 : area / along;
  });
  const thin = Math.min(...widths);
  const thick = Math.max(...widths);
  return thick === 0 ? 1 : thin === 0 ? Infinity : thick / thin;
}

/** How much more a matrix grows one way than the other: what a dot shows, which has no line. */
function oval([a, b, c, d]: Matrix): number {
  // The longest and the shortest way across a circle after it.
  const [sum, area] = [a * a + b * b + c * c + d * d, a * d - b * c];
  const apart = Math.sqrt(Math.max(0, sum * sum - 4 * area * area));
  const [most, least] = [Math.sqrt((sum + apart) / 2), Math.sqrt(Math.max(0, sum - apart) / 2)];
  return most < 1e-9 ? 1 : least < 1e-9 ? Infinity : most / least;
}

/**
 * A11: a scale one way more than the other does not make a line thicker on one
 * side than on another, nor a small solid dot look like a dash. Each element
 * counts as the screen shows it, its track and the one of the whole icon added
 * up; what is over the limit is said of the track that moves it.
 */
export function strokeFindings(moving: Moving): Finding[] {
  const shapes = [...parseSvg(moving.regular).shapes, ...moving.add];
  const directions = shapes.map((shape) => {
    try {
      return directionsOf(shape);
    } catch {
      return [];
    }
  });
  const dots = new Set(shapes.flatMap((shape, index) => (isDot(shape) ? [index] : [])));
  const whole = moving.tracks.findIndex((track) => !track.parts);
  const trackOf = shapes.map((_, part) => {
    const own = moving.tracks.findIndex((track) => track.parts?.includes(part));
    return own < 0 ? whole : own;
  });
  const lines = moving.tracks.map(() => 1);
  const solid = moving.tracks.map(() => 1);
  for (const { values } of choreographyMoments(moving)) {
    for (const [part, { matrix, opacity }] of drawnAt(moving, values, { extras: true })) {
      const index = trackOf[part] ?? -1;
      if (index < 0 || opacity < SHOWS) continue;
      if (dots.has(part)) solid[index] = Math.max(solid[index] ?? 1, oval(matrix));
      const ways = dots.has(part) ? [] : (directions[part] ?? []);
      if (ways.length > 0) lines[index] = Math.max(lines[index] ?? 1, unevenness(ways, matrix));
    }
  }
  const times = (ratio: number) => (Number.isFinite(ratio) ? ratio.toFixed(2) : "flat");
  return moving.tracks.flatMap((_, index) => {
    const [line = 1, dot = 1] = [lines[index], solid[index]];
    const messages = [
      ...(line > QUALITY.stretch + 1e-9
        ? [
            `track ${index} stretches its lines ${times(line)} times thicker one way than the other; at most ${QUALITY.stretch}`,
          ]
        : []),
      ...(dot > QUALITY.dot + 1e-9
        ? [
            `track ${index} stretches a dot ${times(dot)} times one way more than the other; at most ${QUALITY.dot.toFixed(2)}`,
          ]
        : []),
    ];
    return messages.map((message) => ({ rule: "A11", message }));
  });
}

/**
 * A12: in the second format, a style the icon has plays its movement or says
 * `"static"`; it does not stay still because the build found no parts.
 */
export function styleFindings(
  choreography: Choreography,
  styles: StyleMotion,
  variants: readonly string[]
): Finding[] {
  if (choreography.version !== 2) return [];
  return styles.still
    .filter((style) => variants.includes(style))
    .filter(
      (style) => choreography.variants?.[style as keyof Choreography["variants"]] !== "static"
    )
    .map((style) => ({
      rule: "A12",
      message: `${style} stays still: its drawing does not have the moved parts, or cannot show a split line; draw them, give their order in "variants", or say "${style}": "static"`,
    }));
}

/**
 * A7 to A12 for one animation by hand that passed A1 to A5, with the shape
 * of its movement for the warning about two icons that move alike.
 */
export async function qualityFindings(
  { choreography, drawings, base }: Movement,
  variants: readonly string[]
): Promise<{ findings: Finding[]; shape?: string }> {
  const { moving } = resolveChoreography(choreography, drawings.regular, base);
  if (!moving) return { findings: [] };
  const styles = styleMotion(moving, drawings);
  const engine = engineChoreography(moving, styles);
  return {
    findings: [
      ...weightFindings(moving, engine),
      ...(await collisionFindings(moving)),
      ...perceptibleFindings(moving),
      ...genericFindings(moving),
      ...strokeFindings(moving),
      ...styleFindings(choreography, styles, variants),
    ],
    shape: motionShape(engine),
  };
}
