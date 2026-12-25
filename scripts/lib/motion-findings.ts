import { availableParallelism, totalmem } from "node:os";
import { Worker } from "node:worker_threads";

import { choreographyProblems, movementOf, type Choreography } from "./choreography.ts";
import { settled } from "./ink.ts";
import type { IconRecord, IconSources } from "./manifest.ts";
import { qualityFindings } from "./quality.ts";
import { unreadable } from "./svg.ts";

export type Findings = { rule: string; message: string }[];

export interface Measured {
  name: string;
  findings: Findings;
  /** How it moves, to compare with the others. */
  shape?: string;
  family?: string;
}

/** The icons of one thread. It reads the files again by itself. */
export interface Batch {
  root: string;
  records: IconRecord[];
  invalid: Set<string>;
}

/** Animations by hand for each thread: with fewer, starting one costs more than it saves. */
const BATCH = 25;
/** Memory of the computer for each thread, in GB: the check never takes all of a small one. */
const ROOM = 4;

/** How many threads the check starts: two on a computer with 8 GB, whatever its cores. */
export const threadsFor = (movements: number, cores: number, bytes: number): number =>
  Math.max(1, Math.min(cores, Math.round(bytes / 2 ** 30 / ROOM), Math.ceil(movements / BATCH)));

/**
 * A1 to A5 for every icon, then A7 to A12 for each movement that passed them.
 * The loop turns after each icon, to free what was drawn (see `settled`).
 */
export async function measure(
  { records, invalid }: Pick<Batch, "records" | "invalid">,
  sources: IconSources,
  choreographies: Map<string, Choreography>
): Promise<Measured[]> {
  const readable = new Map([...choreographies].filter(([name]) => !invalid.has(name)));
  const drawn = (name: string) =>
    Object.values(sources.get(name) ?? {}).every((source) => unreadable(source) === undefined);
  const measured: Measured[] = [];
  for (const record of records) {
    const { name } = record;
    const regular = sources.get(name)?.regular;
    // Without a drawing, or with a movement the rules cannot read, nothing is measured.
    if (regular === undefined || invalid.has(name)) continue;
    // G5 says which drawing cannot be read, of the icon or of its base.
    const base = readable.get(name)?.base;
    if (!drawn(name) || (base && !drawn(base))) continue;
    const movement = movementOf(record, readable, sources);
    const findings: Findings = choreographyProblems(
      record,
      regular,
      choreographies.get(name),
      movement?.base,
      movement?.drawings
    );
    const icon: Measured = { name, findings };
    if (movement && findings.length === 0) {
      const { choreography } = movement;
      const quality = await qualityFindings(movement, record.variants);
      findings.push(...quality.findings);
      icon.shape = quality.shape;
      icon.family = choreography.family ?? choreography.base ?? name;
    }
    measured.push(icon);
    await settled();
  }
  return measured;
}

function measureInThread(batch: Batch): Promise<Measured[]> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./motion-worker.ts", import.meta.url), {
      workerData: batch,
    });
    worker.once("message", resolve);
    worker.once("error", reject);
    // After a message or an error this changes nothing.
    worker.once("exit", (code) => reject(new Error(`A thread of the check ended early (${code})`)));
  });
}

/** What the rules of motion find in each icon, and the icons that move alike (A10). */
export async function motionFindings(
  root: string,
  records: IconRecord[],
  sources: IconSources,
  choreographies: Map<string, Choreography>,
  invalid: Set<string>,
  threads = threadsFor(choreographies.size, availableParallelism(), totalmem())
): Promise<{ findings: Map<string, Findings>; alike: string[][] }> {
  let measured: Measured[];
  if (threads <= 1) {
    measured = await measure({ records, invalid }, sources, choreographies);
  } else {
    // One icon to each thread in turn, the animated ones first: they take the time.
    const moving = records.filter(({ name }) => choreographies.has(name));
    const still = records.filter(({ name }) => !choreographies.has(name));
    const batches = Array.from({ length: threads }, (_, thread) =>
      [...moving, ...still].filter((_, index) => index % threads === thread)
    );
    measured = (
      await Promise.all(batches.map((batch) => measureInThread({ root, records: batch, invalid })))
    ).flat();
  }

  const byName = new Map(measured.map((icon) => [icon.name, icon]));
  const findings = new Map<string, Findings>();
  const shapes = new Map<string, Measured[]>();
  // In the order of the manifest, whichever thread was first.
  for (const { name } of records) {
    const icon = byName.get(name);
    if (!icon) continue;
    findings.set(name, icon.findings);
    if (icon.shape === undefined) continue;
    shapes.set(icon.shape, [...(shapes.get(icon.shape) ?? []), icon]);
  }
  // Icons of one family may move alike; others that do look generic.
  const alike = [...shapes.values()]
    .filter((icons) => new Set(icons.map(({ family }) => family)).size > 1)
    .map((icons) => icons.map(({ name }) => name));
  return { findings, alike };
}
