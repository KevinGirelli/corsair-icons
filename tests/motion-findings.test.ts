// @vitest-environment node
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { expect, test } from "vitest";

import { readChoreographies } from "../scripts/lib/choreography.ts";
import { readManifest, readSources } from "../scripts/lib/manifest.ts";
import { motionFindings, threadsFor } from "../scripts/lib/motion-findings.ts";
import { partsHash } from "../scripts/lib/motion.ts";
import { checkInput, svg, tempFolder } from "./icon-files.ts";

const motion = (part: number, frame: object) => ({
  $schema: "../motion.schema.json",
  trigger: "hover",
  duration: 400,
  easing: "ease-out",
  tracks: [{ parts: [part], frames: [{}, frame, {}] }],
});

/** Two that move alike, one that is only a pulse, one without its part, and one that stays still. */
const motions = {
  bar: motion(0, { y: 2 }),
  line: motion(0, { y: 2 }),
  lost: motion(7, { y: 2 }),
  ring: motion(0, { scale: 1.1 }),
};

function checkout() {
  const drawings: Record<string, string> = {
    bar: svg('<path d="M3 4h18" /><path d="M3 20h18" />'),
    line: svg('<path d="M3 4h18" /><path d="M3 20h18" />'),
    lost: svg('<path d="M3 6h18" />'),
    ring: svg('<circle cx="12" cy="12" r="9" />'),
    still: svg('<path d="M4 12h16" />'),
  };
  const { manifestText } = checkInput(
    Object.fromEntries(Object.entries(drawings).map(([name, regular]) => [name, { regular }])),
    (records) => {
      for (const record of records) {
        if (!(record.name in motions)) continue;
        record.archetype = "custom";
        record.partsHash = partsHash(drawings[record.name] ?? "", [0]);
      }
    }
  );
  return tempFolder({
    "icons/manifest.json": manifestText,
    ...Object.fromEntries(
      Object.entries(drawings).map(([name, text]) => [`icons/regular/${name}.svg`, text])
    ),
    ...Object.fromEntries(
      Object.entries(motions).map(([name, text]) => [
        `icons/motion/${name}.json`,
        JSON.stringify(text),
      ])
    ),
  });
}

const run = (root: string, threads: number, invalid = new Set<string>()) =>
  motionFindings(
    root,
    readManifest(root).icons,
    readSources(root),
    readChoreographies(root, new Map()),
    invalid,
    threads
  );

test("the threads find what one pass finds, in the order of the manifest", async () => {
  const root = checkout();
  const one = await run(root, 1);
  expect([...one.findings.keys()]).toEqual(["bar", "line", "lost", "ring", "still"]);
  expect(one.findings.get("lost")?.map(({ rule }) => rule)).toContain("A1");
  expect(one.findings.get("ring")?.map(({ rule }) => rule)).toContain("A10");
  expect(one.findings.get("still")).toEqual([]);
  expect(one.alike).toEqual([["bar", "line"]]);

  for (const threads of [2, 3]) {
    const many = await run(root, threads);
    expect([...many.findings]).toEqual([...one.findings]);
    expect(many.alike).toEqual(one.alike);
  }
}, 60_000);

test("a file that is not JSON stops no thread, and its icon is not measured", async () => {
  const root = checkout();
  writeFileSync(path.join(root, "icons/motion/ring.json"), "{");
  const { findings } = await run(root, 2, new Set(["ring"]));
  expect([...findings.keys()]).toEqual(["bar", "line", "lost", "still"]);
}, 60_000);

test("a drawing that cannot be read stops no thread, and its icon is not measured", async () => {
  const root = checkout();
  writeFileSync(path.join(root, "icons/regular/ring.svg"), "not a drawing");
  for (const threads of [1, 2]) {
    const { findings } = await run(root, threads);
    expect([...findings.keys()]).toEqual(["bar", "line", "lost", "still"]);
  }
}, 60_000);

test("nor is an icon whose base cannot be read", async () => {
  const root = checkout();
  const file = path.join(root, "icons/motion/line.json");
  writeFileSync(file, JSON.stringify({ ...motions.line, version: 2, base: "ring" }));
  writeFileSync(path.join(root, "icons/regular/ring.svg"), "not a drawing");
  const { findings } = await run(root, 1);
  expect([...findings.keys()]).toEqual(["bar", "lost", "still"]);
});

test("a thread that fails fails the check", async () => {
  const root = checkout();
  const read = [readManifest(root).icons, readSources(root), readChoreographies(root)] as const;
  // The threads read the files again, and this one is a folder by then.
  rmSync(path.join(root, "icons/regular/ring.svg"));
  mkdirSync(path.join(root, "icons/regular/ring.svg"));
  await expect(motionFindings(root, ...read, new Set(), 2)).rejects.toThrow("EISDIR");
}, 60_000);

test("a computer with little memory gets few threads, whatever its cores", () => {
  const gb = 2 ** 30;
  expect(threadsFor(400, 8, 8 * gb)).toBe(2);
  // A CI runner says a little less than its 16 GB.
  expect(threadsFor(400, 4, 15.6 * gb)).toBe(4);
  expect(threadsFor(400, 2, 64 * gb)).toBe(2);
  expect(threadsFor(400, 8, 1 * gb)).toBe(1);
  expect(threadsFor(10, 8, 64 * gb)).toBe(1);
  expect(threadsFor(0, 8, 64 * gb)).toBe(1);
});
