// @vitest-environment node
import { expect, test } from "vitest";

import { checkAllIcons, checkIcons, type CheckInput } from "../scripts/lib/check.ts";
import { formatManifest } from "../scripts/lib/manifest.ts";
import { checkInput, CIRCLE, svg } from "./icon-files.ts";

const ring = { regular: svg(CIRCLE) };
const SQUARE = '<rect x="3" y="3" width="18" height="18" rx="2" />';
const square = { regular: svg(SQUARE) };

const rules = (input: CheckInput) => checkIcons(input).map(({ rule }) => rule);
const drawn = (regular: string, filled?: string) =>
  rules(checkInput({ ring: { regular, ...(filled === undefined ? {} : { filled }) } }));

test("icons that follow the rules give no problem", () => {
  const filled = svg('<path d="M3 3h18v18H3z" /><path d="M8 12h8" fill="none" />', "filled");
  expect(checkIcons(checkInput({ ring, square: { ...square, filled } }))).toEqual([]);
});

test.each([
  ["G0", "another order of attributes", ring.regular.replace('cx="12" cy="12"', 'cy="12" cx="12"')],
  ["G1", "another canvas", ring.regular.replace("0 0 24 24", "0 0 20 20")],
  ["G1", "a fixed size", ring.regular.replace("<svg", '<svg width="24"')],
  ["G2", "paint outside the safe area", svg('<rect x="1.8" y="3" width="18" height="18" />')],
  ["G3", "paint outside the canvas", svg('<rect x="1" y="3" width="18" height="18" />')],
  ["G4", "another stroke", ring.regular.replace('stroke-width="2"', 'stroke-width="1.5"')],
  ["G5", "a group", ring.regular.replace(CIRCLE, `<g>${CIRCLE}</g>`)],
  ["G5", "a path that is not one", svg('<path d="M3 3 Q" />')],
  ["G6", "a fixed colour", svg(CIRCLE.replace("/>", 'fill="#f00" />'))],
  ["G7", "a hollow dot", svg(`${SQUARE}<circle cx="12" cy="12" r="1" />`)],
  ["G8", "too many decimal places", svg('<path d="M3.12345 3h17v17" />')],
  ["G9", "too many elements", svg(SQUARE + '<path d="M6 6h1" />'.repeat(12))],
  ["G10", "a small drawing", svg('<path d="M8 12h8" />')],
  ["G11", "a comment", `<!-- made by -->\n${ring.regular}`],
])("%s: %s", (rule, _, regular) => {
  expect(drawn(regular)).toContain(rule);
});

test("a drawing that cannot be read is only G5: nothing measures it, and its exceptions stay", () => {
  const measured: string[] = [];
  const measure = (what: string) => () => {
    measured.push(what);
    return [];
  };
  const input: CheckInput = {
    ...checkInput({ ring: { regular: ring.regular.replace(CIRCLE, `<g>${CIRCLE}</g>`) } }),
    exceptions: [{ icon: "ring", rule: "W3", reason: "the lines are close" }],
    weights: measure("weights"),
    sharp: measure("sharp"),
    tone: measure("tone"),
  };
  // Nor are the fields the build writes compared: it needs the drawing first.
  for (const icon of input.manifest.icons) icon.variants = ["regular"];
  input.manifestText = formatManifest(input.manifest);
  expect(checkIcons(input).map(({ file, rule }) => [file, rule])).toEqual([
    ["icons/regular/ring.svg", "G5"],
  ]);
  expect(measured).toEqual([]);
});

test("a filled drawing follows the same rules, with its own limits", () => {
  const same = svg('<path d="M3 3h18v18H3z" />', "filled");
  expect(drawn(ring.regular, same)).toEqual([]);
  const outside = svg('<path d="M-0.5 2h20.5v20H-0.5z" />', "filled");
  expect(drawn(ring.regular, outside)).toContain("G3");
  expect(drawn(ring.regular, svg(CIRCLE))).toContain("G4");
});

test("F1: a filled drawing paints where the regular one paints", () => {
  const nudged = svg('<path d="M2.6 3h18.4v18H2.6z" />', "filled");
  expect(drawn(ring.regular, nudged)).toEqual([]);
  const wide = svg('<path d="M2 2h20v20H2z" />', "filled");
  expect(drawn(ring.regular, wide)).toEqual(["F1"]);
});

test.each([
  ["N1", "Ring"],
  ["N1", "ring--two"],
  ["N9", "all"],
  ["N9", "category-ring"],
  ["N9", "animated-ring"],
  ["N5", "ring-filled"],
  ["N5", "ring-bold"],
])("%s: the name %s", (rule, name) => {
  expect(rules(checkInput({ [name]: ring }))).toContain(rule);
});

test("a word that is also a style is fine where it means something else", () => {
  expect(rules(checkInput({ bold: ring, "light-bulb": square }))).toEqual([]);
});

test("N6 and N7: a name and a drawing belong to one icon", () => {
  expect(rules(checkInput({ ring, round: ring }))).toEqual(["N7"]);
  const shared = checkInput({ ring, square }, ([first]) => {
    first?.aliases.push({ name: "square", deprecatedIn: null });
  });
  expect(rules(shared)).toEqual(["N6"]);
  // `Ab1` and `AB1` are one file on macOS and on Windows.
  expect(rules(checkInput({ "a-b1": ring, ab1: square }))).toEqual(["N6"]);
});

test("N8: a published name stays, at least as an alias with its version", () => {
  const base = checkInput({ ring }).manifest;
  const renamed = (deprecatedIn: string | null) => ({
    ...checkInput({ round: ring }, ([icon]) => {
      icon?.aliases.push({ name: "ring", deprecatedIn });
    }),
    base,
  });
  expect(rules({ ...checkInput({ square }), base })).toEqual(["N8"]);
  expect(rules(renamed(null))).toEqual(["N8"]);
  expect(rules(renamed("0.2.0"))).toEqual([]);
});

test("T1 and T2: tags and categories", () => {
  const input = checkInput({ ring }, ([icon]) => {
    if (!icon) return;
    icon.tags = ["Round", "ring"];
    icon.categories = ["unknown" as never];
  });
  expect(rules(input)).toEqual(["T1", "T1", "T2"]);
});

test("M1 and M2: the files and the manifest go together", () => {
  const input = checkInput({ ring });
  expect(rules({ ...input, sources: new Map() })).toEqual(["M1"]);
  expect(
    rules({
      ...input,
      sources: new Map([
        ["ring", ring],
        ["square", square],
      ]),
    })
  ).toEqual(["M1"]);
  expect(rules({ ...input, sources: new Map([["ring", square]]) })).toEqual(["M2"]);
  expect(rules({ ...input, manifestText: JSON.stringify(input.manifest) })).toEqual(["M2"]);
  expect(rules(checkInput({ ring: { filled: svg(SQUARE, "filled") } }))).toEqual(["M1"]);
});

test("E1: an exception needs a reason, and goes away with its problem", () => {
  const small = checkInput({ ring: { regular: svg('<path d="M8 12h8" />') } });
  const exception = { icon: "ring", rule: "G10", reason: "It is a dash." };
  expect(rules({ ...small, exceptions: [exception] })).toEqual([]);
  expect(rules({ ...small, exceptions: [{ ...exception, reason: " " }] })).toEqual(["E1"]);
  expect(rules({ ...checkInput({ ring }), exceptions: [exception] })).toEqual(["E1"]);

  const broken = checkInput({ ring: { regular: svg('<path d="M3 3 Q" />') } });
  const never = { ...exception, rule: "G5" };
  expect(rules({ ...broken, exceptions: [never] })).toEqual(["G5", "E1"]);
});

test("E1: the quality rules of a movement take an exception, the limits of A1 to A6 do not", () => {
  const moved = (rule: string) => ({
    ...checkInput({ ring }),
    motion: () => [{ rule, message: "measured" }],
  });
  for (const rule of ["A7", "A8", "A10", "A11"]) {
    expect(
      rules({ ...moved(rule), exceptions: [{ icon: "ring", rule, reason: "Before the guide." }] })
    ).toEqual([]);
  }
  for (const rule of ["A1", "A6", "A9", "A12"]) {
    expect(
      rules({ ...moved(rule), exceptions: [{ icon: "ring", rule, reason: "Before the guide." }] })
    ).toEqual([rule, "E1"]);
  }
});

test("L1: imported drawings need the license text", () => {
  const input = checkInput({ ring }, ([icon]) => {
    if (icon) icon.source = { kind: "imported" };
  });
  expect(rules({ ...input, hasLicenses: false })).toEqual(["L1"]);
});

test("checkAllIcons finds the same, and lets the event loop turn between two icons", async () => {
  const seen: string[] = [];
  const input = {
    ...checkInput({ "Bad-name": { regular: ring.regular }, ring, square }),
    weights: () => {
      seen.push("drawn");
      setImmediate(() => seen.push("freed"));
      return [];
    },
  };
  const found = checkIcons(input);
  expect(found.length).toBeGreaterThan(0);
  await new Promise((resolve) => setImmediate(resolve));
  seen.length = 0;
  expect(await checkAllIcons(input)).toEqual(found);
  expect(seen.slice(0, 5)).toEqual(["drawn", "freed", "drawn", "freed", "drawn"]);
});
