import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { motionHash } from "../scripts/lib/approval.ts";
import type { CheckInput } from "../scripts/lib/check.ts";
import type { Choreography, Movement } from "../scripts/lib/choreography.ts";
import {
  derivedFields,
  formatManifest,
  type IconRecord,
  type Manifest,
} from "../scripts/lib/manifest.ts";
import { parseSvg, writeSvg, type DrawnStyle } from "../scripts/lib/svg.ts";

/** An icon that follows every rule: a circle from 2 to 22. */
export const CIRCLE = '<circle cx="12" cy="12" r="9" />';

export const svg = (shapes: string, style: DrawnStyle = "regular") =>
  writeSvg(style, parseSvg(`<svg>${shapes}</svg>`).shapes);

type Files = Partial<Record<DrawnStyle, string>>;

export function iconRecord(name: string, files: Files): IconRecord {
  return {
    name,
    ...derivedFields(name, files),
    categories: ["layout"],
    tags: ["sample"],
    aliases: [],
    since: "0.1.0",
    source: { kind: "original" },
  };
}

/** What the checker reads for these icons, all in order. */
export function checkInput(
  icons: Record<string, Files>,
  edit: (records: IconRecord[]) => void = () => {}
): CheckInput {
  const records = Object.entries(icons).map(([name, files]) => iconRecord(name, files));
  edit(records);
  const manifest: Manifest = {
    $schema: "./manifest.schema.json",
    schemaVersion: 1,
    icons: records,
  };
  return {
    manifest,
    manifestText: formatManifest(manifest),
    sources: new Map(Object.entries(icons)),
    exceptions: [],
    hasLicenses: true,
  };
}

/** A new folder with these files, outside the repository. */
export function tempFolder(files: Record<string, string> = {}): string {
  const folder = mkdtempSync(path.join(tmpdir(), "corsair-icons-test-"));
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(folder, name)), { recursive: true });
    writeFileSync(path.join(folder, name), text);
  }
  return folder;
}

/** `icons/motion/approved.json` approving these movements, on these drawings, as they are. */
export function approvedFile(
  movements: Record<string, { motion: object; drawings: Movement["drawings"] }>
): string {
  const icons = Object.fromEntries(
    Object.entries(movements).map(([name, { motion, drawings }]) => [
      name,
      {
        hash: motionHash({ choreography: motion as Choreography, drawings }),
        by: ["Mary Read"],
        ref: "#1",
      },
    ])
  );
  return JSON.stringify({ $schema: "../approved.schema.json", icons });
}
