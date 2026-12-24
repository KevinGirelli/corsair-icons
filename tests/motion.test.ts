// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";

import { expect, test } from "vitest";

import type { Manifest } from "../scripts/lib/manifest.ts";
import {
  elementLines,
  MAX_REACH,
  parseOrigin,
  partsHash,
  posed,
  reach,
} from "../scripts/lib/motion.ts";
import { svg } from "./icon-files.ts";

const LID = '<path d="M3 6h18" />';
const BOX = '<path d="M5 6v14h14V6" />';
const HANDLE = '<path d="M9 3h6" />';
const bin = svg(LID + BOX + HANDLE);

test("the elements of a drawing are its lines between the svg tags", () => {
  expect(elementLines(bin).map((line) => line.trim())).toEqual([LID, BOX, HANDLE]);
});

test("an origin is x and y on the grid; anything else is not a number", () => {
  expect(parseOrigin("12 3")).toEqual([12, 3]);
  expect(parseOrigin(" 4.5  20 ")).toEqual([4.5, 20]);
  expect(parseOrigin("12").every(Number.isFinite)).toBe(false);
});

test("A2: the parts summary changes when the drawing is reordered", () => {
  const reordered = svg(BOX + LID + HANDLE);
  expect(partsHash(bin, [0])).not.toBe(partsHash(reordered, [0]));
  expect(partsHash(bin, [0])).toBe(partsHash(reordered, [1]));
  expect(partsHash(bin, [0, 2])).not.toBe(partsHash(bin, [2, 0]));
  expect(partsHash(bin, [0])).toMatch(/^sha256:[0-9a-f]{64}$/);
});

test("reach measures how far the ink goes past the box", () => {
  expect(reach(posed(bin, undefined))).toBe(0);
  // The lid goes from 2 to 22 with its round ends: 3 units right take it 1 past.
  expect(reach(posed(bin, "translate(3 0)"))).toBeCloseTo(1, 0);
  expect(reach(posed(bin, "translate(6 0)"))).toBeGreaterThan(MAX_REACH);
  // Only the handle moves up: it goes 1 unit past the top.
  const handleUp = posed(bin, undefined, new Map([[2, "translate(0 -3)"]]));
  expect(reach(handleUp)).toBeCloseTo(1, 0);
});

test("only an animation by hand makes an animated icon, and each has its file", () => {
  const { icons } = JSON.parse(readFileSync("icons/manifest.json", "utf8")) as Manifest;
  const custom = icons.filter(({ archetype }) => archetype === "custom");
  expect(icons.filter(({ archetype }) => archetype && archetype !== "custom")).toEqual([]);
  expect(icons.some((icon) => "motion" in icon)).toBe(false);
  expect(custom.filter(({ name }) => !existsSync(`icons/motion/${name}.json`))).toEqual([]);
  for (const icon of icons) {
    expect(existsSync(`registry/default/components/icons/animated/${icon.name}.tsx`)).toBe(
      icon.archetype === "custom"
    );
  }
});
