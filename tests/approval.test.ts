// @vitest-environment node
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { Ajv } from "ajv";
import { check, resolveConfig } from "prettier";
import { expect, test } from "vitest";

import {
  approvalProblems,
  isApproved,
  motionHash,
  readApprovals,
  type Approvals,
} from "../scripts/lib/approval.ts";
import {
  readChoreographies,
  type Base,
  type Choreography,
  type Movement,
} from "../scripts/lib/choreography.ts";
import { partsHash } from "../scripts/lib/motion.ts";
import { approvedFile, checkInput, svg, tempFolder } from "./icon-files.ts";

const hop: Choreography = {
  $schema: "../motion.schema.json",
  trigger: "hover",
  duration: 400,
  easing: "ease-out",
  tracks: [{ parts: [0], frames: [{}, { y: -2 }, {}] }],
};

const line = svg('<path d="M4 12h16" />');
/** The hop on one line, with some of its file changed. */
const movement = (edit: Partial<Choreography> = {}, more: Partial<Movement> = {}): Movement => ({
  choreography: { ...hop, ...edit },
  drawings: { regular: line },
  ...more,
});

test("the summary is of the movement, not of the layout of its file", () => {
  const hash = motionHash(movement());
  expect(hash).toMatch(/^sha256:[0-9a-f]{64}$/);
  // Other key order, no $schema: the same movement.
  const { $schema, ...rest } = hop;
  expect($schema).toBeDefined();
  expect(
    motionHash({
      drawings: { regular: line },
      choreography: { tracks: rest.tracks, easing: "ease-out", duration: 400, trigger: "hover" },
    })
  ).toBe(hash);
  expect(motionHash(movement({ duration: 450 }))).not.toBe(hash);
});

test("the summary has every drawing the reviewer saw, and the base", () => {
  const other = svg('<path d="M4 13h16" />');
  const base: Base = { name: "lift", choreography: { ...hop, duration: 300 }, regular: line };
  const hashes = [
    movement(),
    movement({}, { drawings: { regular: other } }),
    movement({}, { drawings: { regular: line, sharp: line } }),
    movement({}, { drawings: { regular: line, filled: line } }),
    movement({}, { drawings: { regular: line, filled: other } }),
    movement({}, { drawings: { regular: line, tone: [0] } }),
    movement({}, { base }),
    movement({}, { base: { ...base, regular: other } }),
    movement({}, { base: { ...base, choreography: { ...hop, duration: 350 } } }),
  ].map(motionHash);
  expect(new Set(hashes).size).toBe(hashes.length);
  // How the file of the drawing is indented does not count.
  const flat = line.replaceAll("\n  <", "\n<");
  expect(flat).not.toBe(line);
  expect(motionHash(movement({}, { drawings: { regular: flat } }))).toBe(hashes[0]);
});

test("A6: every movement is approved as it is, and the ledger lists only those, in order", () => {
  const files = new Map<string, Movement | undefined>([
    ["star", movement()],
    ["bell", movement({ duration: 300 })],
    // Its file does not read: that is the problem to say, not its approval.
    ["cup", undefined],
  ]);
  const entry = (hash: string) => ({ hash, by: ["Mary Read"], ref: "#7" });
  const ledger: Approvals = {
    icons: {
      bell: entry(motionHash(movement({ duration: 350 }))),
      cup: entry(motionHash(movement())),
      ring: entry(motionHash(movement())),
      apple: entry(motionHash(movement())),
    },
  };
  expect(approvalProblems(ledger, files)).toEqual([
    {
      file: "icons/motion/star.json",
      rule: "A6",
      message: expect.stringMatching(/^is not approved: .*`pnpm motion:approve star --by/),
    },
    {
      file: "icons/motion/bell.json",
      rule: "A6",
      message: expect.stringMatching(
        /^the movement, its base or the drawing changed since the approval in #7: .*motion:sheet bell/
      ),
    },
    {
      file: "icons/motion/approved.json",
      rule: "A6",
      message: 'approves "ring", which has no icons/motion/ring.json: remove it',
    },
    {
      file: "icons/motion/approved.json",
      rule: "A6",
      message: 'approves "apple", which has no icons/motion/apple.json: remove it',
    },
    { file: "icons/motion/approved.json", rule: "A6", message: "is not sorted by icon" },
  ]);
  expect(isApproved(ledger, "bell", movement({ duration: 350 }))).toBe(true);
  expect(isApproved(ledger, "bell", movement({ duration: 300 }))).toBe(false);
  // The same file on another drawing is not what was approved.
  const redrawn = { drawings: { regular: svg('<path d="M4 13h16" />') } };
  expect(isApproved(ledger, "bell", movement({ duration: 350 }, redrawn))).toBe(false);
});

test("the ledger is not a movement, and a checkout without one approves nothing", () => {
  const root = tempFolder({
    "icons/motion/star.json": JSON.stringify(hop),
    "icons/motion/approved.json": approvedFile({
      star: { motion: hop, drawings: { regular: line } },
    }),
  });
  expect([...readChoreographies(root).keys()]).toEqual(["star"]);
  expect(isApproved(readApprovals(root), "star", movement())).toBe(true);
  expect(readApprovals(tempFolder())).toEqual({ icons: {} });
});

const project = path.resolve(import.meta.dirname, "..");
const read = (file: string) => readFileSync(path.join(project, file), "utf8");
/** Runs a script of this project in a checkout, as `pnpm` does. Each is a new Node: slow on a busy computer. */
const run = (root: string, script: string, ...args: string[]) => {
  const { status, stdout, stderr } = spawnSync(
    process.execPath,
    [path.join(project, "scripts", script), ...args],
    { cwd: root, encoding: "utf8" }
  );
  return { status, text: stdout + stderr };
};

/** Two icons with a movement each, and what the scripts read of a checkout. */
function checkout(motions: Record<string, object>, exceptions: object[] = []) {
  const drawings: Record<string, string> = {
    bar: svg('<path d="M3 4h18" /><path d="M3 20h18" />'),
    ring: svg('<circle cx="12" cy="12" r="9" />'),
  };
  const { manifestText } = checkInput(
    Object.fromEntries(Object.entries(drawings).map(([name, regular]) => [name, { regular }])),
    (records) => {
      for (const record of records) {
        record.archetype = "custom";
        record.partsHash = partsHash(drawings[record.name] ?? "", [0]);
      }
    }
  );
  return tempFolder({
    ".prettierrc.json": read(".prettierrc.json"),
    "LICENSES/mit.txt": "",
    "icons/manifest.json": manifestText,
    "icons/exceptions.json": JSON.stringify(exceptions),
    ...Object.fromEntries(
      ["manifest", "motion", "approved"].map((name) => [
        `icons/${name}.schema.json`,
        read(`icons/${name}.schema.json`),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(drawings).map(([name, text]) => [`icons/regular/${name}.svg`, text])
    ),
    ...Object.fromEntries(
      Object.entries(motions).map(([name, motion]) => [
        `icons/motion/${name}.json`,
        JSON.stringify(motion),
      ])
    ),
  });
}

const drop = { ...hop, tracks: [{ parts: [0], frames: [{}, { y: 2 }, {}] }] };
const pulse = { ...hop, tracks: [{ parts: [0], frames: [{}, { scale: 1.1 }, {}] }] };

test("motion:approve writes the ledger as Prettier wants it, and again without a change", async () => {
  const root = checkout({ bar: drop, ring: drop });
  const file = path.join(root, "icons/motion/approved.json");
  const approval = ["--by", "Mary Read", "--ref", "#30"];
  // Commas and spaces both separate icons, as in motion:sheet.
  expect(run(root, "approve-motion.ts", "ring,bar", ...approval).status).toBe(0);
  const first = readFileSync(file, "utf8");
  expect(await check(first, { ...(await resolveConfig(file)), filepath: file })).toBe(true);
  expect(first).toContain('"by": ["Mary Read"]');
  expect(Object.keys(readApprovals(root).icons)).toEqual(["bar", "ring"]);

  expect(run(root, "approve-motion.ts", "ring", ...approval).status).toBe(0);
  expect(readFileSync(file, "utf8")).toBe(first);

  // An approval has a person and a place, and an icon that moves.
  expect(run(root, "approve-motion.ts", "ring", "--by", " ", "--ref", "#30").status).toBe(1);
  expect(run(root, "approve-motion.ts", "ring", "--by", "Mary Read").status).toBe(1);
  expect(run(root, "approve-motion.ts", "heart", ...approval).text).toContain("heart has no");
  expect(readFileSync(file, "utf8")).toBe(first);
}, 60_000);

test("icons:check asks for a new approval when the drawing changes, and measures each movement", () => {
  const excused = [{ icon: "ring", rule: "A10", reason: "Before the guide." }];
  const root = checkout({ bar: drop, ring: pulse }, excused);
  expect(run(root, "check-icons.ts").text).toMatch(/A6 +is not approved: .*motion:approve bar/);
  run(root, "approve-motion.ts", "bar", "ring", "--by", "Mary Read", "--ref", "#30");
  expect(run(root, "check-icons.ts")).toEqual({
    status: 0,
    text: expect.stringContaining("2 icons follow the rules"),
  });

  // The pulse needs its exception.
  writeFileSync(path.join(root, "icons/exceptions.json"), "[]");
  expect(run(root, "check-icons.ts").text).toMatch(
    /A10 +ring: the only movement is the whole icon/
  );

  // A file that does not read: its approval and its exception wait for it.
  writeFileSync(path.join(root, "icons/exceptions.json"), JSON.stringify(excused));
  writeFileSync(path.join(root, "icons/motion/ring.json"), "{");
  const broken = run(root, "check-icons.ts").text;
  expect(broken).toMatch(/S1 +is not JSON/);
  expect(broken).not.toMatch(/A6|E1/);
  writeFileSync(path.join(root, "icons/motion/ring.json"), JSON.stringify(pulse));

  // Nor does a drawing that cannot be read ask for a build or an approval: neither would work.
  const file = path.join(root, "icons/regular/bar.svg");
  const bar = readFileSync(file, "utf8");
  writeFileSync(file, bar.replace("M3 20h18", "M3 20hx"));
  expect(run(root, "check-icons.ts").text.match(/^ +[A-Z]\d+ /gm)).toEqual(["  G5 "]);

  // The line that stays still moves: `partsHash` does not see it, the approval does.
  writeFileSync(file, bar.replace("M3 20h18", "M4 20h16"));
  const redrawn = run(root, "check-icons.ts").text;
  expect(redrawn).toMatch(/icons\/motion\/bar\.json\n +A6 .*the drawing changed since/);
  expect(redrawn).not.toMatch(/A2 /);
}, 60_000);

test("the schema of the ledger", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const schema = JSON.parse(
    readFileSync(path.join(root, "icons", "approved.schema.json"), "utf8")
  ) as object;
  const validate = new Ajv({ allErrors: true }).compile(schema);
  const entry = { hash: motionHash(movement()), by: ["Mary Read"], ref: "#19" };
  expect(validate({ $schema: "../approved.schema.json", icons: { star: entry } })).toBe(true);
  expect(validate({ icons: { star: { ...entry, by: [] } } })).toBe(false);
  expect(validate({ icons: { star: { ...entry, hash: "abc" } } })).toBe(false);
  expect(validate({ icons: { Star: entry } })).toBe(false);
  expect(validate({ icons: { star: { ...entry, note: "ok" } } })).toBe(false);
  // The ledger of this checkout follows it.
  expect(
    validate(JSON.parse(readFileSync(path.join(root, "icons/motion/approved.json"), "utf8")))
  ).toBe(true);
});
