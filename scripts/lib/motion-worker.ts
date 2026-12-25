/** One thread of `motionFindings`. */
import { parentPort, workerData } from "node:worker_threads";

import { readChoreographies } from "./choreography.ts";
import { readSources } from "./manifest.ts";
import { measure, type Batch } from "./motion-findings.ts";

const batch = workerData as Batch;
// The check already reported the files that are not JSON, and counts them as invalid.
const choreographies = readChoreographies(batch.root, new Map());
parentPort?.postMessage(await measure(batch, readSources(batch.root), choreographies));
