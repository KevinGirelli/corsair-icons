// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";

import { Ajv } from "ajv";
import { expect, test } from "vitest";

import {
  choreographyMoments,
  calmEasing,
  choreographyProblems,
  choreographyReach,
  compactFrame,
  drawnAt,
  engineChoreography,
  baseOf,
  buildMotion,
  findParts,
  linedUp,
  movedParts,
  offsets,
  readChoreographies,
  resolveChoreography,
  springPoints,
  SPRINGS,
  styleMotion,
  type Choreography,
  type Moving,
  type Track,
} from "../scripts/lib/choreography.ts";
import type { IconRecord } from "../scripts/lib/manifest.ts";
import { partsHash } from "../scripts/lib/motion.ts";
import { iconRecord, svg, tempFolder } from "./icon-files.ts";

/** A chevron and a dot, apart: part 0 and part 1. */
const regular = svg('<path d="m9 18 6-6-6-6" /><circle cx="5" cy="12" r="1" />');

const nudge: Choreography = {
  $schema: "../motion.schema.json",
  trigger: "hover",
  duration: 350,
  easing: "ease-in-out",
  tracks: [
    {
      parts: [0],
      frames: [{}, { x: 2, offset: 0.4 }, { x: -0.5 }, {}],
      pose: { x: 2 },
    },
    {
      parts: [1],
      origin: "center",
      at: [0.5, 1],
      frames: [{ scale: 0.5, opacity: 0 }, {}],
      pose: {},
    },
  ],
};

/** A file read against its drawing, for the build and the reach. */
function motionOf(
  choreography: Choreography,
  drawing = regular,
  base?: Parameters<typeof resolveChoreography>[2]
): Moving {
  const { moving, problems } = resolveChoreography(choreography, drawing, base);
  if (!moving) throw new Error(JSON.stringify(problems));
  return moving;
}

const custom = (edit: Partial<IconRecord> = {}): IconRecord => ({
  ...iconRecord("nudge", { regular }),
  archetype: "custom",
  partsHash: partsHash(regular, [0, 1]),
  ...edit,
});

test("offsets are filled in like the Web Animations API", () => {
  expect(offsets([{}, {}, {}])).toEqual([0, 0.5, 1]);
  expect(offsets([{}, { offset: 0.4 }, {}, {}])).toEqual([0, 0.4, 0.7, 1]);
  expect(offsets([{ offset: 0.2 }, {}])).toEqual([0.2, 1]);
});

test("the build writes one timeline per track, as long as the run", () => {
  const engine = engineChoreography(motionOf(nudge));
  expect(engine).toEqual(expect.objectContaining({ duration: 350, cycle: 1050 }));
  expect(engine).not.toHaveProperty("archetype");
  expect(engine).not.toHaveProperty("still");
  // Offset, then x: the values at rest at the end are left out.
  expect(engine.tracks[0]).toEqual({
    parts: [0],
    run: [[0], [0.4, 2], [0.7, -0.5], [1]],
    pose: [1, 2],
  });
  // Held hidden until half the run: scale 0.5 across and down, opacity 0.
  expect(engine.tracks[1]).toEqual({
    parts: [1],
    origin: "center",
    run: [[0, 0, 0, 0, 0.5, 0.5, 0], [0.5, 0, 0, 0, 0.5, 0.5, 0], [1]],
    pose: [1],
  });
});

test("a frame leaves out the values at rest at its end, and scaleY when it is scaleX", () => {
  const rest = { x: 0, y: 0, rotate: 0, sx: 1, sy: 1, opacity: 1 };
  expect(compactFrame(0.25, rest)).toEqual([0.25]);
  expect(compactFrame(1, { ...rest, y: -1.5 })).toEqual([1, 0, -1.5]);
  expect(compactFrame(1, { ...rest, rotate: 360 })).toEqual([1, 0, 0, 360]);
  expect(compactFrame(1, { ...rest, sx: 1.2, sy: 1.2 })).toEqual([1, 0, 0, 0, 1.2]);
  expect(compactFrame(1, { ...rest, sx: 0.7 })).toEqual([1, 0, 0, 0, 0.7, 1]);
  expect(compactFrame(1, { ...rest, opacity: 0.5 })).toEqual([1, 0, 0, 0, 1, 1, 0.5]);
  expect(compactFrame(1 / 3, { ...rest, x: 2 / 3 })).toEqual([0.3333, 0.6667]);
});

test("a track of the whole icon keeps its frames on the grid, and scales across and down", () => {
  const whole = engineChoreography(
    motionOf({
      ...nudge,
      tracks: [{ origin: "12 3", frames: [{ y: 1.2, scale: [0.7, 1] }, {}] }],
    })
  );
  // The engine turns them into percent of the icon.
  expect(whole.tracks[0]).toEqual({ origin: [12, 3], run: [[0, 0, 1.2, 0, 0.7, 1], [1]] });
});

test("a style whose drawing does not line up with the parts stays still", () => {
  // The same elements, a little thicker: they line up.
  const filled = svg('<path d="m9 18 6-6-6-6z" /><circle cx="5" cy="12" r="1.5" />', "filled");
  expect(linedUp(regular, filled, [0, 1])).toBe(true);
  // One shape for both: the parts are not there.
  const merged = svg('<path d="m9 18 6-6-6-6zM4 11h2v2H4z" />', "filled");
  expect(linedUp(regular, merged, [0])).toBe(false);
  // Two elements, but the dot moved to the other side.
  const moved = svg('<path d="m9 18 6-6-6-6z" /><circle cx="19" cy="12" r="1" />', "filled");
  expect(linedUp(regular, moved, [0])).toBe(true);
  expect(linedUp(regular, moved, [1])).toBe(false);
  const still = (choreography: Choreography, drawings: { sharp?: string; filled?: string }) =>
    styleMotion(motionOf(choreography), drawings).still;
  expect(still(nudge, { filled: merged })).toEqual(["filled"]);
  expect(still(nudge, { filled, sharp: merged })).toEqual(["sharp"]);
  // The whole icon moves the same in every style.
  const whole = { ...nudge, tracks: [{ frames: [{ y: 1 }, {}] }] };
  expect(still(whole, { filled: merged })).toEqual([]);
  expect(engineChoreography(motionOf(nudge), { still: ["filled"], map: {} }).still).toEqual([
    "filled",
  ]);
});

test("the tone goes to the engine only when a track moves one of its elements", () => {
  const toneOf = (choreography: Choreography, tone: number[], drawing = regular) =>
    buildMotion(choreography, { regular: drawing, tone }).engine;
  expect(toneOf(nudge, [1]).tone).toEqual([1]);
  const first = { ...nudge, tracks: nudge.tracks.slice(0, 1) };
  expect(toneOf(first, [0, 1]).tone).toEqual([0, 1]);
  expect(toneOf(first, [1])).not.toHaveProperty("tone");
  const whole = { ...nudge, tracks: [{ frames: [{ y: 1 }, {}] }] };
  expect(toneOf(whole, [0])).not.toHaveProperty("tone");
  // The layer behind a split line would stay while the pieces go: it is still.
  const split = {
    ...lift,
    split: [{ part: 0, segments: ["M9 18 15 12", "M15 12 9 6"] }],
    tracks: [{ parts: ["0.0"], frames: [{}, { y: 1 }, {}] }],
  };
  expect(toneOf(split, [0]).still).toEqual(["duotone"]);
  expect(toneOf(split, [0])).not.toHaveProperty("tone");
  expect(toneOf(split, [1])).not.toHaveProperty("still");
});

test("a partsHash left on an icon without an animation is reported", () => {
  const left = { ...custom(), archetype: undefined };
  expect(choreographyProblems(left, regular, undefined)).toEqual([
    { rule: "A1", message: "partsHash does nothing without an animation by hand" },
  ]);
  expect(choreographyProblems({ ...left, partsHash: undefined }, regular, undefined)).toEqual([]);
});

test("a calm easing never takes a frame past its neighbours", () => {
  expect(calmEasing("ease-out")).toBe(true);
  expect(calmEasing("cubic-bezier(0.2, 0, 0, 1)")).toBe(true);
  expect(calmEasing("cubic-bezier(0.3, 1.6, 0.5, 1)")).toBe(false);
  expect(calmEasing("steps(4)")).toBe(false);
});

test("a custom icon with its file and the right summary gives no problem", () => {
  expect(choreographyProblems(custom(), regular, nudge)).toEqual([]);
  // No animation and no file: nothing to check here.
  expect(choreographyProblems(iconRecord("nudge", { regular }), regular, undefined)).toEqual([]);
});

const track = nudge.tracks[0] as NonNullable<Choreography["tracks"][number]>;

test.each([
  ["no file", custom(), undefined, "A1", "custom needs icons/motion/nudge.json"],
  ["a file without custom", custom({ archetype: undefined }), nudge, "A1", "only moves"],
  [
    "a part the drawing has not",
    custom(),
    { ...nudge, tracks: [{ ...track, parts: [5] }] },
    "A1",
    "the drawing has 2 elements",
  ],
  [
    "one part in two tracks",
    custom(),
    { ...nudge, tracks: [track, { ...track, pose: {} }] },
    "A1",
    "is in two tracks",
  ],
  [
    "two tracks of the whole icon",
    custom({ partsHash: undefined }),
    { ...nudge, tracks: [{ frames: [{}, {}] }, { frames: [{}, {}] }] },
    "A1",
    "two tracks move the whole icon",
  ],
  [
    "an end away from rest",
    custom(),
    { ...nudge, tracks: [{ ...track, frames: [{}, { x: 1 }] }] },
    "A1",
    "ends away from the static icon",
  ],
  [
    "offsets out of order",
    custom(),
    { ...nudge, tracks: [{ ...track, frames: [{}, { offset: 0.8 }, { offset: 0.2 }, {}] }] },
    "A1",
    "in order",
  ],
  [
    "a track outside the run",
    custom(),
    { ...nudge, tracks: [{ ...track, at: [0.6, 0.4] as [number, number] }] },
    "A1",
    "is not a part of the run",
  ],
  [
    "a pose in only some tracks",
    custom(),
    { ...nudge, tracks: [track, { ...nudge.tracks[1], frames: [{}, {}], pose: undefined }] },
    "A1",
    "some tracks have a pose",
  ],
  ["a reordered drawing", custom({ partsHash: "sha256:old" }), nudge, "A2", "set partsHash to"],
  ["a run too long", custom(), { ...nudge, duration: 1700 }, "A4", "150 to 1600 ms"],
  ["a loop too short", custom(), { ...nudge, cycle: 500 }, "A4", "800 to 3600 ms"],
  ["a loop too long", custom(), { ...nudge, cycle: 3700 }, "A4", "800 to 3600 ms"],
  [
    "an easing that overshoots",
    custom(),
    { ...nudge, easing: "cubic-bezier(0.3, 1.6, 0.5, 1)" },
    "A4",
    "cubic-bezier",
  ],
])("%s", (_, record, choreography, rule, message) => {
  const problems = choreographyProblems(record, regular, choreography as Choreography);
  expect(problems).toContainEqual({ rule, message: expect.stringContaining(message) });
});

test("A3: the check measures every moment of the run, and the pose", () => {
  // The ink of the chevron ends at x 16: 12 more units take it 4 past the box.
  const far = { ...nudge, tracks: [{ ...track, frames: [{}, { x: 12 }, {}], pose: { x: 0 } }] };
  expect(choreographyReach(motionOf(far, regular))).toBeGreaterThan(2);
  expect(
    choreographyProblems(custom({ partsHash: partsHash(regular, [0]) }), regular, far)
  ).toEqual([{ rule: "A3", message: expect.stringContaining("units past the box") }]);
  // Only the pose goes far.
  const posedFar = { ...nudge, tracks: [{ ...track, frames: [{}, {}], pose: { x: 12 } }] };
  expect(choreographyReach(motionOf(posedFar, regular))).toBeGreaterThan(2);
  // A full turn in the middle of a segment is sampled, not only its ends.
  const square = svg('<rect x="2" y="2" width="20" height="20" />');
  const turn = { ...nudge, tracks: [{ frames: [{}, { rotate: 360 }] }] };
  expect(choreographyReach(motionOf(turn, square))).toBeGreaterThan(2);
  expect(choreographyReach(motionOf(nudge, regular))).toBeLessThanOrEqual(2);
});

test("the schema takes the format and refuses an unknown field", () => {
  const schema = JSON.parse(
    readFileSync(path.join(import.meta.dirname, "..", "icons", "motion.schema.json"), "utf8")
  ) as object;
  const validate = new Ajv({ allErrors: true }).compile(schema);
  expect(validate(nudge)).toBe(true);
  expect(validate({ ...nudge, tracks: [{ ...track, frames: [{ skew: 3 }, {}] }] })).toBe(false);
  expect(validate({ ...nudge, trigger: "press" })).toBe(false);
});

test("a motion file that is not JSON is reported by name, not as a crash", () => {
  const root = tempFolder({
    "icons/motion/check.json": JSON.stringify(nudge),
    "icons/motion/star.json": '{ "trigger": "hover", }',
  });
  const broken = new Map<string, string>();
  expect([...readChoreographies(root, broken).keys()]).toEqual(["check"]);
  expect([...broken.keys()]).toEqual(["star"]);
  expect(broken.get("star")).toMatch(/^is not JSON: /);
  // The build has no list to keep it in: it stops, and says which file.
  expect(() => readChoreographies(root)).toThrow(/^icons\/motion\/star\.json is not JSON: /);
});

/** The second format: an intent, an easing of its own when it needs one. */
const lift: Choreography = {
  $schema: "../motion.schema.json",
  version: 2,
  intent: "the chevron and the dot lift, one after the other",
  trigger: "hover",
  duration: 400,
  tracks: [{ parts: [0, 1], at: [0, 0.8], stagger: 0.2, frames: [{}, { y: -1 }, {}] }],
};

const problemsOf = (
  choreography: Choreography,
  drawing = regular,
  base?: Parameters<typeof resolveChoreography>[2]
) => resolveChoreography(choreography, drawing, base).problems;

test("v2: a stagger starts and ends each part later, all as long, and ease-out by default", () => {
  const engine = engineChoreography(motionOf(lift));
  expect(engine.easing).toBe("ease-out");
  expect(engine.tracks).toEqual([
    // Each holds still before and after its window.
    { parts: [0], run: [[0], [0.4, 0, -1], [0.8], [1]] },
    { parts: [1], run: [[0], [0.2], [0.6, 0, -1], [1]] },
  ]);
  // Past the end of `at`: 0.7 of the run each, the last one up to its end.
  const three = motionOf(
    { ...lift, tracks: [{ parts: [2, 0, 1], at: [0, 0.7], stagger: 0.15, frames: [{}, {}] }] },
    svg('<path d="M4 4h1" /><path d="M8 4h1" /><path d="M12 4h1" />')
  );
  expect(three.tracks.map(({ parts, at }) => [parts, at])).toEqual([
    [[2], [0, 0.7]],
    [[0], [0.15, 0.85]],
    [[1], [0.3, 1]],
  ]);
  expect(problemsOf({ ...lift, tracks: [{ parts: [0], stagger: 0.2, frames: [{}, {}] }] })).toEqual(
    [{ rule: "A1", message: "a stagger needs two parts or more" }]
  );
  expect(
    problemsOf({
      ...lift,
      tracks: [{ parts: [0, 1], stagger: 0.5, at: [0.2, 0.6], frames: [{}, {}] }],
    })
  ).toEqual([
    {
      rule: "A1",
      message:
        'a stagger of 0.5 takes the last of 2 parts to 1.1 of the run: end "at" at 0.5 or before',
    },
  ]);
  // Without an `at` the first part already takes the whole run.
  expect(
    problemsOf({ ...lift, tracks: [{ parts: [0, 1], stagger: 0.1, frames: [{}, {}] }] })
  ).toEqual([{ rule: "A1", message: expect.stringContaining('end "at" at 0.9 or before') }]);
});

test("v2: a track plays its own easing or spring, and the check holds both to calm limits", () => {
  const engine = engineChoreography(
    motionOf({
      ...lift,
      tracks: [
        { parts: [0], frames: [{}, { x: 1 }, {}], spring: "lively" },
        { parts: [1], frames: [{}, { x: 1 }, {}], easing: "ease-in-out" },
      ],
    })
  );
  // The spring is only the way back to rest: the way out keeps the icon's easing.
  expect(engine.tracks.map(({ easing }) => easing)).toEqual([["", 0.5], ["ease-in-out"]]);
  const record = custom({ partsHash: partsHash(regular, [0]) });
  const one = (edit: Partial<Track>) =>
    choreographyProblems(record, regular, {
      ...lift,
      tracks: [{ parts: [0], frames: [{}, { x: 1 }, {}], ...edit }],
    });
  expect(one({ spring: "lively" })).toEqual([]);
  // The easing is for the way out, the spring for the way back.
  expect(one({ spring: "lively", easing: "ease-in" })).toEqual([]);
  expect(one({ easing: "cubic-bezier(0.3, 1.6, 0.5, 1)" })).toContainEqual({
    rule: "A4",
    message: expect.stringContaining("a spring may overshoot"),
  });
  expect(one({ spring: "bouncy" as "firm" })).toContainEqual({
    rule: "A4",
    message: 'track 0 spring "bouncy": firm, lively, loose',
  });
});

test("v2: a spring goes past by what the guide says, and ends within 0.8% of the way", () => {
  const past = Object.fromEntries(
    Object.entries(SPRINGS).map(([name, ratio]) => [
      name,
      Math.round((Math.max(...springPoints(ratio)) - 1) * 100),
    ])
  );
  expect(past).toEqual({ firm: 5, lively: 16, loose: 30 });
  for (const ratio of Object.values(SPRINGS)) {
    const points = springPoints(ratio);
    expect(points).toHaveLength(37);
    expect([points[0], points.at(-1)]).toEqual([0, 1]);
    // No jump into its last point.
    expect(Math.abs(1 - (points.at(-2) ?? 0))).toBeLessThan(0.011);
  }
});

test("v2: each frame has its easing to the next, over the track's and the icon's", () => {
  const [fall, slow] = ["cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)"];
  const easings = (edit: Partial<Track>) =>
    engineChoreography(motionOf({ ...lift, tracks: [{ parts: [0], frames: [{}, {}], ...edit }] }))
      .tracks[0]?.easing;
  const frames = [{ easing: slow }, { y: -2, easing: fall }, { y: 1 }, {}];
  expect(easings({ frames })).toEqual([slow, fall, ""]);
  expect(easings({ frames, easing: "linear" })).toEqual([slow, fall, "linear"]);
  expect(easings({ frames, spring: "lively" })).toEqual([slow, fall, 0.5]);
  // Before its window and after it a track holds: each easing stays with its own leg.
  expect(easings({ frames, at: [0.2, 0.8] })).toEqual([slow, slow, fall, ""]);
  expect(easings({ frames, at: [0, 0.8], spring: "lively" })).toEqual([slow, fall, 0.5]);

  const problems = (edit: Partial<Track>) =>
    choreographyProblems(custom({ partsHash: partsHash(regular, [0]) }), regular, {
      ...lift,
      tracks: [{ parts: [0], frames, ...edit }],
    }).map(({ message }) => message);
  expect(problems({})).toEqual([]);
  expect(
    problems({ frames: [{ easing: "cubic-bezier(0.3, 1.6, 0.5, 1)" }, { y: 1 }, {}] })
  ).toEqual([expect.stringContaining("a spring may overshoot")]);
  expect(problems({ frames: [{}, { y: 1 }, { easing: "ease-in" }] })).toEqual([
    expect.stringContaining("on its last frame"),
  ]);
  expect(
    problems({
      frames: [{}, { y: 1, easing: "ease-in" }, {}],
      spring: "lively",
    })
  ).toEqual([expect.stringContaining("on the way to its last frame")]);
});

test("v2: the check follows a spring only on the way back to rest", () => {
  const moving = motionOf({
    ...lift,
    tracks: [
      {
        parts: [0],
        at: [0, 0.8],
        frames: [{}, { offset: 0.5, y: -4 }, {}],
        spring: "loose",
      },
    ],
  });
  const moments = choreographyMoments(moving).map(({ time, values }) => ({
    time: Number(time),
    y: values[0]?.y ?? 0,
  }));
  const highest = Math.min(...moments.map(({ y }) => y));
  // On the way out it stops at its frame; on the way back it goes past rest, by 30% of the way.
  expect(highest).toBe(-4);
  const back = moments.filter(({ time }) => time > 0.4);
  expect(Math.max(...back.map(({ y }) => y))).toBeCloseTo(1.19, 1);
  expect(moments.filter(({ time }) => time <= 0.4).every(({ y }) => y <= 0)).toBe(true);
  // Every point of its curve is a moment: none of the overshoot falls between two of them.
  expect(back.filter(({ time }) => time <= 0.8).length).toBeGreaterThanOrEqual(32);
  expect(back.filter(({ time }) => time > 0.8).every(({ y }) => y === 0)).toBe(true);
});

test("v2: the check follows a spring past the pose of active", () => {
  const down = (more: Partial<Track>) =>
    motionOf({
      ...lift,
      tracks: [{ parts: [0], frames: [{}, { y: 1 }, {}], pose: { y: 6 }, ...more }],
    });
  const lowest = (moving: Moving) =>
    Math.max(...choreographyMoments(moving).map(({ values }) => values[0]?.y ?? 0));
  expect(lowest(down({}))).toBe(6);
  expect(lowest(down({ spring: "loose" }))).toBeCloseTo(7.8, 1);
  // The box counts it: at rest in the pose it fits, on the way there it leaves.
  const reach = (more: Partial<Track>) => choreographyReach(down({ pose: { y: 7 }, ...more }));
  expect(reach({})).toBeLessThanOrEqual(2);
  expect(reach({ spring: "loose" })).toBeGreaterThan(2);
  const times = choreographyMoments(down({ spring: "loose" })).map(({ time }) => time);
  expect(times.at(-1)).toBe("pose");
  expect(times.filter((time) => time === "to pose")).toHaveLength(35);
});

test("v2: a loop plays the run, then rests; the first format stretches it as before", () => {
  const timing = (edit: Partial<Choreography>) => {
    const { duration, cycle, rests } = engineChoreography(motionOf({ ...lift, ...edit }));
    return { duration, cycle, rests };
  };
  expect(timing({ duration: 1100, cycle: 1300 })).toEqual({
    duration: 1100,
    cycle: 1300,
    rests: true,
  });
  expect(timing({ duration: 1600 })).toEqual({ duration: 1600, cycle: 3600, rests: true });
  // A loader never stops.
  expect(timing({ duration: 1300, cycle: 1300 }).rests).toBeUndefined();
  expect(engineChoreography(motionOf(nudge)).rests).toBeUndefined();
  expect(
    choreographyProblems(custom(), regular, { ...lift, duration: 1200, cycle: 1000 })
  ).toContainEqual({ rule: "A4", message: expect.stringContaining("shorter than the run") });
});

test("a long run is measured as closely as a short one", () => {
  const moments = (duration: number) =>
    choreographyMoments(motionOf({ ...nudge, duration, cycle: 3600 })).map(({ time }) => time);
  const widest = (duration: number) => {
    const times = moments(duration).filter((time) => typeof time === "number");
    return Math.max(...times.map((time, at) => (time - (times[at - 1] ?? 0)) * duration));
  };
  expect(widest(600)).toBeLessThanOrEqual(25 + 1e-6);
  expect(widest(1600)).toBeLessThanOrEqual(25 + 1e-6);
});

test("A3: a spring is measured on its curve, past the frames", () => {
  // 10 units take the chevron 2 past the box; a lively spring takes it farther.
  const far = (spring?: "lively") =>
    choreographyReach(
      motionOf({
        ...lift,
        tracks: [
          { parts: [0], frames: [{}, { x: 10 }], pose: undefined, ...(spring ? { spring } : {}) },
        ],
      })
    );
  // The end is away from rest, but the reach does not care.
  expect(far()).toBeCloseTo(2, 0);
  expect(far("lively")).toBeGreaterThan(far() + 1);
});

test("v2: an extra is drawn after the drawing, hidden at rest, and only an extra track moves it", () => {
  const spark: Choreography = {
    ...lift,
    extras: ['<path d="M12 2v2" />'],
    tracks: [{ parts: ["e0"], frames: [{ opacity: 0 }, { opacity: 1, y: -1 }, { opacity: 0 }] }],
  };
  const moving = motionOf(spark);
  expect(movedParts(moving)).toEqual([]);
  const engine = engineChoreography(moving);
  expect(engine.add).toEqual([["path", { d: "M12 2v2", opacity: "0" }]]);
  expect(engine.tracks[0]?.parts).toEqual([2]);
  expect(choreographyProblems(custom({ partsHash: undefined }), regular, spark)).toEqual([]);
  const showing = {
    ...spark,
    tracks: [{ parts: ["e0"], frames: [{ opacity: 0 }, { opacity: 1 }] }],
  };
  expect(choreographyProblems(custom({ partsHash: undefined }), regular, showing)).toEqual([
    { rule: "A1", message: "track 0 ends with its extras showing: they rest hidden, at opacity 0" },
  ]);
  expect(problemsOf({ ...spark, tracks: [{ parts: [0, "e0"], frames: [{}, {}] }] })).toContainEqual(
    {
      rule: "A5",
      message: "track 0 moves extras and drawn parts: extras rest hidden",
    }
  );
  expect(
    problemsOf({ ...spark, tracks: [{ parts: ["e1"], frames: [{ opacity: 0 }] }] })
  ).toContainEqual({
    rule: "A5",
    message: "track 0 moves extra 1: there are 1",
  });
  expect(
    problemsOf({ ...spark, extras: ['<path d="M1 1h1" /><path d="M2 2h1" />'] })
  ).toContainEqual({
    rule: "A5",
    message: "extra 0 has more than one shape",
  });
});

test("v2: a split element hides while its pieces move, and the summary still covers it", () => {
  const bar = svg('<path d="M4 12h16" /><circle cx="12" cy="6" r="1" />');
  const snap: Choreography = {
    ...lift,
    split: [{ part: 0, segments: ["M4 12h8", "M12 12h8"] }],
    tracks: [
      { parts: ["0.0"], origin: "4 12", frames: [{}, { rotate: -10 }, {}] },
      { parts: ["0.1"], origin: "20 12", frames: [{}, { rotate: 10 }, {}] },
    ],
  };
  const moving = motionOf(snap, bar);
  expect(movedParts(moving)).toEqual([0]);
  const engine = engineChoreography(moving);
  // The pieces rest hidden, and the line hides only while they move.
  expect(engine.add).toEqual([
    ["path", { d: "M4 12h8", opacity: "0" }],
    ["path", { d: "M12 12h8", opacity: "0" }],
  ]);
  expect(engine.tracks.map((track) => track.parts)).toEqual([[2], [3], [0]]);
  const hidden = [0, 0, 0, 0, 1, 1, 0];
  expect(engine.tracks[2]).toEqual({ parts: [0], run: [hidden, [1, ...hidden.slice(1)]] });
  // A piece no track moves still shows, and with a pose everywhere they hold in it.
  const one = engineChoreography(
    motionOf(
      { ...snap, tracks: snap.tracks.slice(0, 1).map((only) => ({ ...only, pose: {} })) },
      bar
    )
  );
  expect(one.tracks.slice(1)).toEqual([
    { parts: [3], run: [[0], [1]], pose: [1] },
    { parts: [0], run: [hidden, [1, ...hidden.slice(1)]], pose: [1, ...hidden.slice(1)] },
  ]);
  // The pieces cover the line: at rest the copy looks like the drawing.
  expect(choreographyReach(moving)).toBe(0);
  expect(problemsOf({ ...snap, tracks: [{ parts: [0], frames: [{}, {}] }] }, bar)).toContainEqual({
    rule: "A5",
    message: "track 0 moves part 0, which is split: move its pieces",
  });
  expect(
    problemsOf({ ...snap, tracks: [{ parts: ["0.2"], frames: [{}, {}] }] }, bar)
  ).toContainEqual({
    rule: "A5",
    message: expect.stringContaining('"0.2": not an element'),
  });
  const segments = ["M4 12h8", "M12 12h8"];
  expect(problemsOf({ ...snap, split: [{ part: 1, segments }] }, bar)).toContainEqual({
    rule: "A5",
    message: expect.stringContaining("split part 1: <circle> cannot be split"),
  });
  expect(
    problemsOf({ ...snap, split: [{ part: 0, segments: ["M4 12h8", "M14 12h6"] }] }, bar)
  ).toContainEqual({
    rule: "A5",
    message: expect.stringMatching(/^split part 0: no segment draws the element at 12\.\d+ 12$/),
  });
});

/** Every rule but the summary of the parts. */
const rulesOf = (choreography: Choreography) =>
  choreographyProblems(custom(), regular, choreography).filter(
    ({ rule, message }) => rule !== "A2" && !message.startsWith("partsHash")
  );

test("v2: pieces come before the extras, which stay out of the movement of the whole icon", () => {
  const spark = { parts: ["e0"], frames: [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }] };
  const both: Choreography = {
    ...lift,
    extras: ['<path d="M12 1h1" />'],
    split: [{ part: 0, segments: ["M9 18 15 12", "M15 12 9 6"] }],
    tracks: [{ frames: [{}, { y: 6 }, {}] }, { parts: ["0.1"], frames: [{}, { x: 1 }, {}] }, spark],
  };
  const moving = motionOf(both);
  const engine = engineChoreography(moving);
  expect(engine.add?.map(([, props]) => props.d)).toEqual(["M9 18 15 12", "M15 12 9 6", "M12 1h1"]);
  expect(engine.tracks.map((track) => track.parts)).toEqual([undefined, [3], [4], [2], [0]]);
  expect(engine.apart).toBe(1);
  expect(rulesOf(both)).toEqual([]);
  // Only with both: without a whole track, or without extras, there is nothing to keep apart.
  expect(
    engineChoreography(motionOf({ ...both, tracks: both.tracks.slice(1) }))
  ).not.toHaveProperty("apart");
  expect(engineChoreography(motionOf(lift))).not.toHaveProperty("apart");
  // The split element is not drawn while it moves, its pieces and the extra are.
  const values = choreographyMoments(moving)[0]?.values ?? [];
  expect([...drawnAt(moving, values).keys()]).toEqual([1, 2, 3]);
  expect([...drawnAt(moving, values, { extras: true }).keys()]).toEqual([1, 2, 3, 4]);
  // The extra is near the top edge: 6 up would take it out of the box if it went along.
  const up = (tracks: Choreography["tracks"]) =>
    choreographyReach(motionOf({ ...lift, extras: both.extras ?? [], tracks }));
  expect(up([{ frames: [{}, { y: -4 }, {}] }, spark])).toBe(0);
  expect(
    up([{ ...spark, frames: spark.frames.map((frame) => ({ ...frame, y: -4 })) }])
  ).toBeGreaterThan(2);
});

test("A1: tracks over the same parts end at rest together; an extra ends anywhere, hidden", () => {
  const turns = (whole: number, part: number, drawing = regular) =>
    choreographyProblems(custom({ partsHash: undefined }), drawing, {
      ...lift,
      tracks: [
        { frames: [{}, { rotate: whole }], easing: "linear" },
        { parts: [0, 1], origin: "12 12", frames: [{}, { rotate: part }] },
      ],
    }).filter(({ rule, message }) => rule === "A1" && message.includes("away"));
  // 216 and 144 are one turn.
  expect(turns(216, 144)).toEqual([]);
  expect(turns(360, -360)).toEqual([]);
  expect(turns(216, 140).map(({ message }) => message.slice(0, 12))).toEqual([
    "track 0 ends",
    "track 1 ends",
  ]);
  // The part it does not undo stays away: only one of the two elements comes back.
  expect(
    rulesOf({
      ...lift,
      tracks: [{ frames: [{}, { x: 2 }] }, { parts: [0], frames: [{}, { x: -2 }] }],
    }).filter(({ message }) => message.includes("away"))
  ).toEqual([{ rule: "A1", message: expect.stringMatching(/^track 0 ends away/) }]);
  // Two opacities do not add up to a full one.
  expect(
    rulesOf({ ...lift, tracks: [{ frames: [{}, { opacity: 0.5 }] }] }).map(({ rule }) => rule)
  ).toContain("A1");
  const extra = (last: object) =>
    rulesOf({
      ...lift,
      extras: ['<path d="M12 8h1" />'],
      tracks: [{ parts: ["e0"], frames: [{ opacity: 0 }, {}, last] }],
    }).filter(({ rule }) => rule === "A1");
  expect(extra({ x: 3, rotate: 40, scale: 0.5, opacity: 0 })).toEqual([]);
  expect(extra({ x: 3, opacity: 0.1 })).toEqual([
    { rule: "A1", message: "track 0 ends with its extras showing: they rest hidden, at opacity 0" },
  ]);
});

test("A4: steps(1, end) switches the opacity in place, or moves what is hidden", () => {
  const jump = (frames: Track["frames"], more: Partial<Track> = {}) =>
    rulesOf({ ...lift, tracks: [{ parts: [0], frames, ...more }] }).filter(
      ({ rule }) => rule === "A4"
    );
  const easing = "steps(1, end)";
  expect(jump([{ easing }, { opacity: 0 }, {}])).toEqual([]);
  expect(
    jump([{ x: 2 }, { x: 2, opacity: 0, easing: "steps(1,end)" }, { x: -2, opacity: 0 }, {}])
  ).toEqual([]);
  expect(jump([{ easing }, { x: 2 }, {}])).toEqual([
    { rule: "A4", message: expect.stringMatching(/^track 0 jumps in sight from frame 0 to 1: /) },
  ]);
  // It hides and moves at once: the jump of the place shows until then, at full opacity.
  expect(jump([{ easing }, { x: 2, opacity: 0 }, {}])).toHaveLength(1);
  expect(jump([{}, { x: 2 }, {}], { easing })).toHaveLength(1);
  expect(jump([{}, { opacity: 0 }, {}], { easing })).toEqual([]);
  for (const other of ["steps(2, end)", "steps(1, start)", "step-end"]) {
    expect(jump([{ easing: other }, { opacity: 0 }, {}])).toEqual([
      { rule: "A4", message: expect.stringContaining(`easing "${other}"`) },
    ]);
  }
  // Two frames at the same offset are a jump too, whatever the easing.
  const at = (second: Track["frames"][number]) =>
    jump([{}, { x: 2, offset: 0.5 }, { ...second, offset: 0.5 }, {}]);
  expect(at({ x: 2 })).toEqual([]);
  expect(at({ x: -2 })).toEqual([
    {
      rule: "A4",
      message: "track 0 jumps in sight from frame 1 to 2: they are at the same offset",
    },
  ]);
  expect(
    jump([
      {},
      { opacity: 0, offset: 0.4 },
      { x: 3, opacity: 0, offset: 0.4 },
      { offset: 0.8, opacity: 0 },
      {},
    ])
  ).toEqual([]);
  // So are two frames closer than one image of the screen: 8 ms at 120 Hz.
  const after = (ms: number, more: Partial<Track> = {}) =>
    jump([{}, { x: 2, offset: 0.5 }, { x: -2, offset: 0.5 + ms / lift.duration! }, {}], more);
  expect(after(8)).toEqual([]);
  expect(after(7.9)).toEqual([
    {
      rule: "A4",
      message: expect.stringMatching(/^track 0 jumps in sight from frame 1 to 2: .*8 ms/),
    },
  ]);
  // A track over half of the run plays in half of the time.
  expect(after(15, { at: [0.5, 1] })).toHaveLength(1);
  expect(after(16, { at: [0.5, 1] })).toEqual([]);
  // The opacity alone may switch as fast as it likes.
  expect(jump([{}, { offset: 0.5 }, { opacity: 0, offset: 0.501 }, {}])).toEqual([]);
  // `active` goes to the pose with the easing of the last leg.
  const hides = [{}, { opacity: 0, easing }, {}];
  expect(jump(hides, { pose: { x: 2 } })).toEqual([
    { rule: "A4", message: expect.stringMatching(/^track 0 jumps in sight to its pose: /) },
  ]);
  expect(jump(hides, { pose: { opacity: 0.4 } })).toEqual([]);
  expect(jump([{ easing }, { opacity: 0 }, {}], { pose: { x: 2 } })).toEqual([]);
  // As the easing of every track it is still refused.
  expect(rulesOf({ ...lift, easing }).map(({ rule }) => rule)).toContain("A4");
  // The check follows it: full until the switch, then gone.
  const opacities = choreographyMoments(
    motionOf({ ...lift, tracks: [{ parts: [0], frames: [{ easing }, { opacity: 0 }, {}] }] })
  ).map(({ values }) => values[0]?.opacity ?? 1);
  const gone = opacities.indexOf(0);
  expect(gone).toBeGreaterThan(1);
  expect(new Set(opacities.slice(0, gone))).toEqual(new Set([1]));
});

test("v2: a base lends its motion, found by the text of its elements", () => {
  const base = { name: "nudge", choreography: lift, regular };
  // The same chevron and dot, in another order, with a bar first.
  const derived = svg(
    '<path d="M4 4h16" /><circle cx="5" cy="12" r="1" /><path d="m9 18 6-6-6-6" />'
  );
  const own: Choreography = {
    $schema: "../motion.schema.json",
    version: 2,
    intent: "the base lift, on more lines",
    base: "nudge",
    tracks: [],
  };
  const engine = engineChoreography(motionOf({ ...own }, derived, base));
  expect(engine.tracks.map((track) => track.parts)).toEqual([[2], [1]]);
  // Its own tracks come after, and may change the timing.
  const longer = motionOf(
    { ...own, duration: 500, tracks: [{ parts: [0], frames: [{}, { x: 1 }, {}] }] },
    derived,
    base
  );
  expect(longer.duration).toBe(500);
  expect(longer.tracks.map((track) => track.parts)).toEqual([[2], [1], [0]]);
  // Its own extras come after the ones of the base, and keep their tracks.
  const spark = (d: string, at: string): Partial<Choreography> => ({
    extras: [`<path d="${d}" />`],
    tracks: [{ parts: [at], frames: [{ opacity: 0 }, {}, { opacity: 0 }] }],
  });
  const both = engineChoreography(
    motionOf(
      { ...own, ...spark("M2 2h1", "e0"), tracks: spark("M2 2h1", "e0").tracks ?? [] },
      derived,
      {
        ...base,
        choreography: {
          ...lift,
          ...spark("M1 1h1", "e0"),
          tracks: [...lift.tracks, ...(spark("", "e0").tracks ?? [])],
        },
      }
    )
  );
  expect(both.add?.map(([, props]) => props.d)).toEqual(["M1 1h1", "M2 2h1"]);
  expect(both.tracks.map((track) => track.parts)).toEqual([[2], [1], [3], [4]]);
  expect(problemsOf(own, svg('<path d="M4 4h16" />'), base)).toContainEqual({
    rule: "A5",
    message: 'element 0 of "nudge" is not in the drawing',
  });
  expect(problemsOf(own, derived)).toContainEqual({
    rule: "A5",
    message: 'base "nudge" has no animation by hand, or its file is not valid',
  });
  expect(
    problemsOf(own, derived, { ...base, choreography: { ...lift, base: "other" } })
  ).toContainEqual({
    rule: "A5",
    message: 'base "nudge" has a base of its own: one level only',
  });
  // The build finds the base by name, with its drawing.
  expect(baseOf(own, new Map([["nudge", lift]]), new Map([["nudge", { regular }]]))).toEqual(base);
  expect(baseOf(own, new Map(), new Map([["nudge", { regular }]]))).toBeUndefined();
  expect(buildMotion(own, { regular: derived }, base).trigger).toBe("hover");
  expect(() => buildMotion(own, { regular: derived })).toThrow(/no animation by hand/);
});

test("v2: a style that draws the parts in another order is mapped, or set by hand", () => {
  // The dot first, then the chevron: as many elements, the same sizes.
  const reordered = svg('<circle cx="5" cy="12" r="1.5" /><path d="m9 18 6-6-6-6z" />', "filled");
  expect(findParts(regular, reordered, [0, 1])).toEqual(
    new Map([
      [0, 1],
      [1, 0],
    ])
  );
  expect(styleMotion(motionOf(lift), { filled: reordered })).toEqual({
    still: [],
    map: { filled: [1, 0] },
  });
  // One element fewer: the parts were merged, it stays still.
  const merged = svg('<path d="m9 18 6-6-6-6zM4 11h2v2H4z" />', "filled");
  expect(findParts(regular, merged, [0])).toBeUndefined();
  expect(
    styleMotion(motionOf({ ...lift, variants: { filled: "static", bold: "static" } }), {
      filled: reordered,
    })
  ).toEqual({
    still: ["bold", "filled"],
    map: {},
  });
  expect(
    styleMotion(motionOf({ ...lift, variants: { sharp: [1, 0] } }), { sharp: regular })
  ).toEqual({
    still: [],
    map: { sharp: [1, 0] },
  });
  const record = custom();
  const filledRecord = custom({ variants: [...record.variants, "filled"] });
  expect(
    choreographyProblems(record, regular, { ...lift, variants: { bold: [1, 0] } })
  ).toContainEqual({
    rule: "A5",
    message: 'bold draws the regular elements: it takes "auto" or "static"',
  });
  expect(
    choreographyProblems(filledRecord, regular, { ...lift, variants: { filled: [1] } })
  ).toContainEqual({
    rule: "A5",
    message: "the filled order lists 1 elements: the regular drawing has 2",
  });
  // A split drawing does not play in a style with its own drawing.
  const split = motionOf({
    ...lift,
    split: [{ part: 0, segments: ["M9 18 15 12", "M15 12 9 6"] }],
    tracks: [{ parts: ["0.0"], frames: [{}, { y: 1 }, {}] }],
  });
  expect(styleMotion(split, { filled: reordered, sharp: regular }).still).toEqual(["filled"]);
  // A style the icon does not have is not named, by the rules or by hand.
  expect(styleMotion(split, { filled: reordered, variants: ["regular", "sharp"] }).still).toEqual(
    []
  );
  const byHand = motionOf({ ...lift, variants: { filled: "static", bold: "static" } });
  expect(styleMotion(byHand, { variants: ["regular", "bold", "sharp"] }).still).toEqual(["bold"]);
});

test("a split line plays in sharp when its pieces draw the icon again with square ends", () => {
  const cut = (drawing: string, segments: string[], sharp?: string) =>
    styleMotion(
      motionOf(
        {
          ...lift,
          split: [{ part: 0, segments }],
          tracks: [{ parts: ["0.0"], frames: [{}, { y: 1 }, {}] }],
        },
        svg(drawing)
      ),
      sharp === undefined ? {} : { sharp: svg(sharp, "sharp") }
    ).still;
  const ring = '<path d="M5 12a7 7 0 1 1 7 7" />';
  const halves = ["M5 12a7 7 0 0 1 7-7", "M12 5a7 7 0 0 1 0 14"];
  expect(cut(ring, halves)).toEqual([]);
  // Square ends of a cut on a tight bend stick out of the line.
  const tight = '<path d="M4 4h14a2 2 0 0 1 2 2v14" />';
  expect(cut(tight, ["M4 4h14a2 2 0 0 1 1.414.586", "M19.414 4.586A2 2 0 0 1 20 6v14"])).toEqual([
    "sharp",
  ]);
  // On the straight part of the same line nothing shows.
  expect(cut(tight, ["M4 4h7", "M11 4h7a2 2 0 0 1 2 2v14"])).toEqual([]);
  // The drawing of sharp is the one compared: here its corner is square, and the pieces are round.
  expect(cut(tight, ["M4 4h7", "M11 4h7a2 2 0 0 1 2 2v14"], '<path d="M4 4h16v16" />')).toEqual([
    "sharp",
  ]);
  expect(cut(ring, halves, ring)).toEqual([]);
  // The split line is not the first one sharp draws: that one is left out, not its neighbour.
  const dot = '<path d="M20 20h1" />';
  expect(cut(ring + dot, halves, dot + ring)).toEqual([]);
});

test("extras are looked up after the elements each style draws", () => {
  const spark: Choreography = {
    ...lift,
    extras: ['<path d="M12 2v2" />'],
    tracks: [{ parts: ["e0"], frames: [{ opacity: 0 }, {}, { opacity: 0 }] }],
  };
  const withWhole = { ...spark, tracks: [{ frames: [{}, { y: 1 }, {}] }, ...spark.tracks] };
  const fewer = svg('<path d="m9 18 6-6-6-6z" />', "filled");
  const more = svg('<path d="M1 1h1" /><path d="M2 2h1" /><path d="M3 3h1" />', "filled");
  for (const choreography of [spark, withWhole]) {
    const styles = (filled: string) => styleMotion(motionOf(choreography), { filled });
    // The regular drawing has 2 elements, so the extra is 2 there.
    expect(styles(fewer)).toEqual({ still: [], map: { filled: [0, 1, 1] } });
    expect(styles(more)).toEqual({ still: [], map: { filled: [0, 1, 3] } });
    // As many: nothing to look up.
    expect(styles(regular)).toEqual({ still: [], map: {} });
  }
});

test("a style with a movement of its own takes it, on its drawing, with its extras going along", () => {
  const filled = svg('<path d="M4 4h6v16H4zM14 4h6v16h-6z" />', "filled");
  const own = {
    extras: ['<path d="M12 6v4" fill="none" />'],
    split: [{ part: 0, segments: ["M4 4h6v16H4z", "M14 4h6v16h-6z"] }],
    tracks: [
      { frames: [{}, { rotate: 8 }, {}] },
      { parts: ["0.1"], frames: [{}, { y: -1 }, {}] },
      { parts: ["e0"], frames: [{ opacity: 1 }, { opacity: 1 }, { opacity: 0 }] },
    ],
  };
  const file = (variants: Choreography["variants"]): Choreography => ({ ...lift, variants });
  const moving = motionOf(file({ filled: own }));
  const styles = styleMotion(moving, { filled });
  expect(styles.still).toEqual([]);
  const engine = engineChoreography(moving, styles);
  // An engine from before own movements reads only `still`, and does not play the wrong parts.
  expect(engine.still).toEqual(["filled"]);
  expect(engine.styles?.filled?.add).toHaveLength(3);
  expect(engine.styles?.filled).not.toHaveProperty("apart");
  const record = custom({ variants: ["regular", "filled"] });
  const problems = (rule: Choreography["variants"], drawings = { filled }) =>
    choreographyProblems(record, regular, file(rule), undefined, drawings).filter(({ message }) =>
      message.includes("filled")
    );
  expect(problems({ filled: own })).toEqual([]);
  // A solid cut in areas that do not paint it again.
  const short = { ...own, split: [{ part: 0, segments: ["M4 4h6v16H4z", "M14 4h6v9h-6z"] }] };
  expect(problems({ filled: short })[0]).toEqual({
    rule: "A5",
    message: expect.stringMatching(/^in filled, .*do not paint the element again/),
  });
  expect(
    problems({ filled: { tracks: [{ parts: [3], frames: [{}, { y: 1 }, {}] }] } })
  ).not.toEqual([]);
  expect(
    problems({ filled: { tracks: [{ frames: [{}, { y: 1 }] }] } }).map(({ rule }) => rule)
  ).toEqual(["A1"]);
});

test("A1: a part that turns on its middle ends at rest in every drawing that plays", () => {
  const two = svg('<path d="M6 4v8" /><path d="M16 12h4" />');
  // 144 of the part on its own middle and 216 of the whole icon on that same point: one turn.
  const turn = (variants?: Choreography["variants"]): Choreography => ({
    version: 2,
    intent: "the needle turns",
    trigger: "hover",
    duration: 600,
    ...(variants ? { variants } : {}),
    tracks: [
      { origin: "6 8", frames: [{}, { rotate: 216 }] },
      { parts: [0], origin: "center", frames: [{}, { rotate: 144 }] },
      { parts: [1], origin: "6 8", frames: [{}, { rotate: 144 }] },
    ],
  });
  const a1 = (drawings: { filled?: string; sharp?: string }, variants?: Choreography["variants"]) =>
    choreographyProblems(
      custom({ partsHash: partsHash(two, [0, 1]), variants: ["regular", "sharp", "filled"] }),
      two,
      turn(variants),
      undefined,
      drawings
    ).filter(({ rule }) => rule === "A1");
  expect(a1({})).toEqual([]);
  expect(a1({ filled: two, sharp: two })).toEqual([]);
  // The same needle, 1 further down.
  const lower = svg('<path d="M6 5v8" /><path d="M16 12h4" />', "filled");
  expect(a1({ filled: lower })).toEqual([
    {
      rule: "A1",
      message: expect.stringMatching(/^part 0 ends away from the static icon in filled, /),
    },
  ]);
  expect(a1({ filled: lower }, { filled: "static" })).toEqual([]);
  // In another order the message still names the part of the movement.
  const turned = svg('<path d="M16 12h4" /><path d="M6 5v8" />', "sharp");
  expect(a1({ sharp: turned })).toEqual([
    { rule: "A1", message: expect.stringMatching(/^part 0 ends away .* in sharp, /) },
  ]);
  // One more element: no track of its own turns it the rest of the way.
  const more = svg('<path d="M6 4v8" /><path d="M16 12h4" /><path d="M12 20h2" />', "filled");
  expect(a1({ filled: more }, { filled: [0, 1] })).toEqual([
    { rule: "A1", message: expect.stringMatching(/^element 2 of filled ends away /) },
  ]);
  // Without an order by hand it stays still, so nothing plays there.
  expect(a1({ filled: more })).toEqual([]);
  expect(a1({ filled: more }, { filled: "static" })).toEqual([]);
});

test("A5: an order by hand names each element of a drawing the icon has, once", () => {
  const filled = svg('<circle cx="5" cy="12" r="1.5" /><path d="m9 18 6-6-6-6z" />', "filled");
  const record = custom({ variants: [...custom().variants, "filled"] });
  const orders = (order: number[], icon = record) =>
    choreographyProblems(icon, regular, { ...lift, variants: { filled: order } }, undefined, {
      filled,
    });
  expect(orders([1, 0])).toEqual([]);
  expect(orders([1, 2])).toEqual([
    { rule: "A5", message: "the filled order names element 2: that drawing has 2" },
  ]);
  expect(orders([1, 1])).toEqual([
    { rule: "A5", message: "the filled order moves element 1 twice" },
  ]);
  expect(orders([1, 0], custom())).toEqual([
    { rule: "A5", message: "the filled order does nothing: the icon has no filled" },
  ]);
});

test("A5: an extra no track moves is reported", () => {
  expect(
    choreographyProblems(custom(), regular, { ...lift, extras: ['<path d="M12 2v2" />'] })
  ).toEqual([{ rule: "A5", message: "extra 0 is in no track: it never shows" }]);
});

test("the schema takes v2, needs its intent, and keeps the first format as it was", () => {
  const schema = JSON.parse(
    readFileSync(path.join(import.meta.dirname, "..", "icons", "motion.schema.json"), "utf8")
  ) as object;
  const validate = new Ajv({ allErrors: true }).compile(schema);
  const full: Choreography = {
    ...lift,
    family: "lift",
    extras: ['<path d="M12 2v2" />'],
    split: [{ part: 0, segments: ["M9 18 15 12", "M15 12 9 6"] }],
    variants: { filled: [1, 0], bold: "static", sharp: "auto" },
    tracks: [
      {
        parts: ["e0"],
        frames: [{ opacity: 0 }, { opacity: 0 }],
        spring: "firm",
      },
      { parts: ["0.1", 1], stagger: 0.1, frames: [{}, {}], easing: "ease-in" },
    ],
  };
  expect(validate(full)).toBe(true);
  expect(validate({ ...lift, intent: undefined })).toBe(false);
  // A frame has an easing; a pose goes nowhere, and the first format has one easing.
  const eased = [{ easing: "ease-in" }, {}];
  expect(validate({ ...lift, tracks: [{ parts: [0], frames: eased }] })).toBe(true);
  expect(
    validate({ ...lift, tracks: [{ parts: [0], frames: [{}, {}], pose: { easing: "ease-in" } }] })
  ).toBe(false);
  expect(validate({ ...nudge, tracks: [{ ...track, frames: eased }] })).toBe(false);
  // A file with a base takes its trigger and timing from it.
  expect(
    validate({
      $schema: lift.$schema,
      version: 2,
      intent: "the base, on more lines",
      base: "nudge",
      tracks: [],
    })
  ).toBe(true);
  expect(validate({ ...lift, trigger: undefined })).toBe(false);
  // Parts meant to meet say so, in v2; the first format has no such field.
  expect(validate({ ...lift, tracks: [{ parts: [0, 1], touch: true, frames: [{}, {}] }] })).toBe(
    true
  );
  expect(validate({ ...lift, tracks: [{ parts: [0, 1], touch: false, frames: [{}, {}] }] })).toBe(
    false
  );
  expect(validate({ ...nudge, tracks: [{ ...track, touch: true }] })).toBe(false);
  expect(validate({ ...lift, extras: ["<g />"] })).toBe(false);
  expect(validate({ ...lift, split: [{ part: 0, segments: ["M4 12h16"] }] })).toBe(false);
  for (const part of ["x0", "0:1"]) {
    expect(validate({ ...lift, tracks: [{ parts: [part], frames: [{}, {}] }] })).toBe(false);
  }
  expect(validate({ ...nudge, intent: "a first format with an intent" })).toBe(false);
  expect(validate({ ...nudge, tracks: [{ ...track, parts: ["e0"] }] })).toBe(false);
  expect(
    validate({
      ...lift,
      tracks: [{ parts: [0], frames: [{}, {}], spring: { stiffness: 100, damping: 10 } }],
    })
  ).toBe(false);
  expect(validate({ ...nudge, tracks: [{ ...track, spring: "firm" }] })).toBe(false);
});
