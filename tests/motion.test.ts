// @vitest-environment node
import { readFileSync } from "node:fs";

import { expect, test } from "vitest";

import { checkIcons } from "../scripts/lib/check.ts";
import type { IconRecord, Manifest } from "../scripts/lib/manifest.ts";
import {
  ARCHETYPES,
  engineMotion,
  MAX_REACH,
  motionProblems,
  motionReach,
  partsHash,
  suggestMotion,
} from "../scripts/lib/motion.ts";
import { checkInput, CIRCLE, iconRecord, svg } from "./icon-files.ts";

const LID = '<path d="M3 6h18" />';
const BOX = '<path d="M5 6v14h14V6" />';
const HANDLE = '<path d="M9 3h6" />';
const bin = svg(LID + BOX + HANDLE);

const record = (fields: Partial<IconRecord>, regular = bin): IconRecord => ({
  ...iconRecord("bin", { regular }),
  ...fields,
});
const problems = (fields: Partial<IconRecord>, regular = bin) =>
  motionProblems(record(fields, regular), regular).map(({ rule, message }) => `${rule} ${message}`);
const opening = (parts: number[], regular = bin): Partial<IconRecord> => ({
  archetype: "open",
  motion: { parts },
  partsHash: partsHash(regular, parts),
});

test("a record that moves its parts with the right summary gives no problem", () => {
  expect(problems(opening([0, 2]))).toEqual([]);
  expect(
    problems({ archetype: "appear", motion: { parts: [1] }, partsHash: partsHash(bin, [1]) })
  ).toEqual([]);
  expect(problems({ archetype: "pulse" })).toEqual([]);
  expect(problems({ archetype: "swing" })).toEqual([]);
});

test.each([
  ["no archetype", { archetype: undefined }, "A1 has no archetype"],
  ["open without parts", { archetype: "open" }, "A1 open needs motion.parts"],
  [
    "appear without parts",
    { archetype: "appear", motion: { parts: [] } },
    "A1 appear needs motion.parts",
  ],
  ["a part out of range", opening([0, 3]), "A1 motion.parts has 3: the drawing has 3 elements"],
  ["a repeated part", opening([0, 0]), "A1 motion.parts repeats an element"],
  ["every element", opening([0, 1, 2]), "A1 motion.parts has every element"],
  [
    "parts on a pulse",
    { archetype: "pulse", motion: { parts: [0] } },
    "A1 motion.parts does nothing in pulse",
  ],
  [
    "a summary on a spin",
    { archetype: "spin", partsHash: partsHash(bin, [0]) },
    "A1 partsHash does nothing in spin",
  ],
  [
    "a direction on a scale",
    { archetype: "scale", motion: { direction: "up" } },
    "A1 motion.direction does nothing",
  ],
  [
    "an origin on a shift",
    { archetype: "shift", motion: { origin: "12 2" } },
    "A1 motion.origin does nothing",
  ],
  [
    "an origin off the grid",
    { archetype: "swing", motion: { origin: "12 30" } },
    'A1 motion.origin "12 30"',
  ],
] satisfies [string, Partial<IconRecord>, string][])("A1: %s", (_, fields, message) => {
  expect(problems(fields).join("\n")).toContain(message);
});

test("A2: the parts summary changes when the drawing is reordered", () => {
  const reordered = svg(BOX + LID + HANDLE);
  const fields = opening([0]);
  expect(problems(fields)).toEqual([]);
  // Element 0 is now the box: the lid would stay and the box would open.
  const [problem] = problems(fields, reordered);
  expect(problem).toContain("A2 the drawing changed and partsHash did not: check motion.parts");
  expect(problem).toContain(partsHash(reordered, [0]));
  expect(partsHash(bin, [0, 2])).not.toBe(partsHash(bin, [2, 0]));
});

test("A3: a movement that takes the ink more than 2 units past the box", () => {
  // A square that fills the box takes its corners out when it turns.
  const edge = svg('<rect x="2" y="2" width="20" height="20" />');
  const far = { archetype: "spin" } satisfies Partial<IconRecord>;
  expect(motionReach(edge, engineMotion(record(far, edge), edge))).toBeGreaterThan(MAX_REACH);
  expect(problems(far, edge).join("\n")).toMatch(
    /^A3 spin takes the ink \d+\.\d\d units past the box; the limit is 2$/
  );
  // The same line moved by `shift` stays within reach.
  expect(problems({ archetype: "shift", motion: { direction: "down" } }, edge)).toEqual([]);
});

test("the checker reports the motion problems of each icon on the manifest", () => {
  const input = checkInput({ ring: { regular: svg(CIRCLE) } }, ([ring]) => {
    if (ring) Object.assign(ring, { archetype: "open" });
  });
  expect(checkIcons(input)).toEqual([]);
  const found = checkIcons({ ...input, motion: motionProblems });
  expect(found.map(({ rule }) => rule)).toEqual(["A1"]);
  expect(found[0]?.message).toContain("ring: open needs motion.parts");
});

test("a swing hangs from the top of its lines unless the record says where", () => {
  expect(engineMotion(record({ archetype: "swing" }), bin)).toEqual({
    archetype: "swing",
    origin: [12, 3],
  });
  expect(engineMotion(record({ archetype: "swing", motion: { origin: "12 20" } }), bin)).toEqual({
    archetype: "swing",
    origin: [12, 20],
  });
  expect(engineMotion(record(opening([0])), bin)).toEqual({ archetype: "open", parts: [0] });
});

test.each([
  ["bell-ring", "swing", undefined],
  ["loader-circle", "spin", undefined],
  ["user-cog", "pulse", undefined],
  ["arrow-down-left", "shift", { direction: "down" }],
  ["download", "shift", { direction: "down" }],
  ["rocket", "shift", { direction: "up" }],
  ["truck", "shift", { direction: "right" }],
  ["circle-check", "scale", undefined],
  ["x", "scale", undefined],
] as const)("the name %s suggests %s", (name, archetype, motion) => {
  const suggestion = suggestMotion(name);
  expect(suggestion.archetype).toBe(archetype);
  expect(suggestion.motion).toEqual(motion);
});

test("a standing icon swings from the bottom of its lines, and a name no rule knows pulses", () => {
  expect(suggestMotion("hammer", bin)).toEqual({
    archetype: "swing",
    motion: { origin: "12 20" },
    byRule: true,
  });
  expect(suggestMotion("hammer")).toEqual({ archetype: "swing", byRule: true });
  expect(suggestMotion("bin")).toEqual({ archetype: "pulse", byRule: false });
});

test("every icon of the catalog has an archetype the engine knows", () => {
  const { icons } = JSON.parse(readFileSync("icons/manifest.json", "utf8")) as Manifest;
  const missing = icons.filter(({ archetype }) => !archetype || !ARCHETYPES.includes(archetype));
  expect(missing.map(({ name }) => name)).toEqual([]);
});
