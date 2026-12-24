/**
 * The approval ledger of the animations by hand, `icons/motion/approved.json`:
 * for each icon, a summary of its movement and who approved it, in which
 * review. The build makes an animated copy only of a movement approved as it
 * is now; a change to the file, to the drawing, or to its base, needs a new
 * approval (A6).
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { APPROVED_FILE, MOTION_FOLDER, type Choreography, type Movement } from "./choreography.ts";
import { elementLines } from "./motion.ts";

export const APPROVED_PATH = `${MOTION_FOLDER}/${APPROVED_FILE}`;

export interface Approval {
  /** `motionHash` of the movement when it was approved. */
  hash: string;
  /** Who approved it in the design review. */
  by: string[];
  /** Where: the pull request, or the task of the review. */
  ref: string;
}

export interface Approvals {
  $schema?: string;
  icons: Record<string, Approval>;
}

/** The ledger, or an empty one when there is no file yet. */
export function readApprovals(root: string): Approvals {
  const file = path.join(root, APPROVED_PATH);
  if (!existsSync(file)) return { icons: {} };
  return JSON.parse(readFileSync(file, "utf8")) as Approvals;
}

/** JSON with its keys in order, so the summary does not change with the layout of the file. */
function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value)
      .filter(([, item]) => item !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([key, item]) => `${JSON.stringify(key)}:${canonical(item)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

/** The elements of a drawing, not the layout of its file. */
const elementsOf = (drawing: string | undefined) =>
  drawing === undefined ? undefined : elementLines(drawing).map((line) => line.trim());

/**
 * A summary of what the reviewer saw: the movement of the file and of its
 * base, and every drawing it plays on. Not their layout, or `$schema`.
 */
export function motionHash({ choreography, drawings, base }: Movement): string {
  const strip = (file: Choreography) =>
    Object.fromEntries(Object.entries(file).filter(([key]) => key !== "$schema"));
  const { regular, sharp, filled, tone } = drawings;
  const seen = {
    motion: strip(choreography),
    drawings: {
      regular: elementsOf(regular),
      sharp: elementsOf(sharp),
      filled: elementsOf(filled),
      tone,
    },
    base: base && {
      name: base.name,
      motion: strip(base.choreography),
      regular: elementsOf(base.regular),
    },
  };
  return `sha256:${createHash("sha256").update(canonical(seen)).digest("hex")}`;
}

/** Whether the movement of an icon is the one its ledger entry approved. */
export function isApproved(approvals: Approvals, name: string, movement: Movement): boolean {
  return approvals.icons[name]?.hash === motionHash(movement);
}

/** The ledger with these movements approved as they are now. */
export function approve(
  approvals: Approvals,
  movements: ReadonlyMap<string, Movement>,
  { by, ref }: Omit<Approval, "hash">
): Approvals {
  const icons = { ...approvals.icons };
  for (const [name, movement] of movements) icons[name] = { hash: motionHash(movement), by, ref };
  return {
    $schema: "../approved.schema.json",
    icons: Object.fromEntries(Object.entries(icons).sort(([a], [b]) => (a < b ? -1 : 1))),
  };
}

/**
 * A6: every animation by hand is approved as it is, and the ledger lists only
 * those, in order. A file the check cannot read has no movement here: its own
 * problem comes first, and its approval stays.
 */
export function approvalProblems(
  approvals: Approvals,
  movements: ReadonlyMap<string, Movement | undefined>
): { file: string; rule: string; message: string }[] {
  const problems: { file: string; rule: string; message: string }[] = [];
  const steps = (name: string) =>
    `play it with \`pnpm motion:sheet ${name}\`, and after the design review run \`pnpm motion:approve ${name} --by "..." --ref "..."\``;
  for (const [name, movement] of movements) {
    if (!movement) continue;
    const entry = approvals.icons[name];
    const file = `${MOTION_FOLDER}/${name}.json`;
    if (!entry) {
      problems.push({ file, rule: "A6", message: `is not approved: ${steps(name)}` });
    } else if (entry.hash !== motionHash(movement)) {
      problems.push({
        file,
        rule: "A6",
        message: `the movement, its base or the drawing changed since the approval in ${entry.ref}: ${steps(name)}`,
      });
    }
  }
  const names = Object.keys(approvals.icons);
  for (const name of names) {
    if (!movements.has(name)) {
      problems.push({
        file: APPROVED_PATH,
        rule: "A6",
        message: `approves "${name}", which has no ${MOTION_FOLDER}/${name}.json: remove it`,
      });
    }
  }
  if (names.some((name, index) => index > 0 && name < (names[index - 1] ?? ""))) {
    problems.push({ file: APPROVED_PATH, rule: "A6", message: "is not sorted by icon" });
  }
  return problems;
}
