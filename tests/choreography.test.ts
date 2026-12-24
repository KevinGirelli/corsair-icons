// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";

import { Ajv } from "ajv";
import { expect, test } from "vitest";

import {
  calmEasing,
  choreographyProblems,
  choreographyReach,
  compactFrame,
  engineChoreography,
  linedUp,
  offsets,
  readChoreographies,
  stillStyles,
  type Choreography,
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
  const engine = engineChoreography(nudge);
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
  const whole = engineChoreography({
    ...nudge,
    tracks: [{ origin: "12 3", frames: [{ y: 1.2, scale: [0.7, 1] }, {}] }],
  });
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
  expect(stillStyles(nudge, { regular, filled: merged })).toEqual(["filled"]);
  expect(stillStyles(nudge, { regular, filled, sharp: merged })).toEqual(["sharp"]);
  // The whole icon moves the same in every style.
  const whole = { ...nudge, tracks: [{ frames: [{ y: 1 }, {}] }] };
  expect(stillStyles(whole, { regular, filled: merged })).toEqual([]);
  expect(engineChoreography(nudge, ["filled"]).still).toEqual(["filled"]);
});

test("the tone goes to the engine only when a track moves one of its elements", () => {
  expect(engineChoreography(nudge, [], [1]).tone).toEqual([1]);
  const first = { ...nudge, tracks: nudge.tracks.slice(0, 1) };
  expect(engineChoreography(first, [], [0, 1]).tone).toEqual([0, 1]);
  expect(engineChoreography(first, [], [1])).not.toHaveProperty("tone");
  const whole = { ...nudge, tracks: [{ frames: [{ y: 1 }, {}] }] };
  expect(engineChoreography(whole, [], [0])).not.toHaveProperty("tone");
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
  ["a run too long", custom(), { ...nudge, duration: 900 }, "A4", "150 to 600 ms"],
  ["a loop too short", custom(), { ...nudge, cycle: 500 }, "A4", "800 to 2000 ms"],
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
  expect(choreographyReach(regular, far)).toBeGreaterThan(2);
  expect(
    choreographyProblems(custom({ partsHash: partsHash(regular, [0]) }), regular, far)
  ).toEqual([{ rule: "A3", message: expect.stringContaining("units past the box") }]);
  // Only the pose goes far.
  const posedFar = { ...nudge, tracks: [{ ...track, frames: [{}, {}], pose: { x: 12 } }] };
  expect(choreographyReach(regular, posedFar)).toBeGreaterThan(2);
  // A full turn in the middle of a segment is sampled, not only its ends.
  const square = svg('<rect x="2" y="2" width="20" height="20" />');
  const turn = { ...nudge, tracks: [{ frames: [{}, { rotate: 360 }] }] };
  expect(choreographyReach(square, turn)).toBeGreaterThan(2);
  expect(choreographyReach(regular, nudge)).toBeLessThanOrEqual(2);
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
