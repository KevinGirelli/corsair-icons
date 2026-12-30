import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import ts from "typescript";
import { expect, test } from "vitest";

const ROOT = path.resolve(import.meta.dirname, "..");
const FOLDER = path.join(ROOT, "registry/default/components/icons/animated");
const ENGINE = path.join(FOLDER, "icon.tsx");

/** The type errors of files, with `engine` in place of `animated/icon.tsx`. */
function typeErrors(files: string[], engine: string) {
  const { config } = ts.readConfigFile(path.join(ROOT, "tsconfig.json"), ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent({ ...config, include: [] }, ts.sys, ROOT);
  const host = ts.createCompilerHost(options);
  const read = host.getSourceFile;
  host.getSourceFile = (file, ...rest) =>
    path.resolve(file) === ENGINE
      ? ts.createSourceFile(file, engine, rest[0])
      : read.call(host, file, ...rest);
  const program = ts.createProgram(files, options, host);
  return files.flatMap((file) =>
    program
      .getSemanticDiagnostics(program.getSourceFile(file))
      .map(
        ({ messageText }) =>
          `${path.basename(file)}: ${ts.flattenDiagnosticMessageText(messageText, " ")}`
      )
  );
}

/** An icon added to a project that keeps its copy of the engine must not break its type check. */
test("an icon with a movement for one style compiles beside an engine from before them", () => {
  const files = readdirSync(FOLDER)
    .map((name) => path.join(FOLDER, name))
    .filter((file) => file !== ENGINE && /^\s+styles: \{/m.test(readFileSync(file, "utf8")));
  expect(files.length).toBeGreaterThan(0);

  const engine = readFileSync(ENGINE, "utf8");
  const older = engine.replace(/^ {2}styles\?: .*\n/m, "");
  expect(older).not.toBe(engine);
  expect(typeErrors(files, engine)).toEqual([]);
  expect(typeErrors(files, older)).toEqual([]);
}, 60_000);
