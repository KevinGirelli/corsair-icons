/**
 * Installs the icons into throwaway copies of the projects in `tests/fixtures`,
 * the way an app would (`shadcn add @corsair-icons/bell`), and checks them
 * there: Tailwind 3 with React 18, Tailwind 4 with React 19, and Expo SDK 54
 * and 57. The web projects render every icon; the Expo ones bundle them for
 * Android and the web. Nothing runs on a device.
 *
 *   pnpm verify:fixtures                  the web projects
 *   pnpm verify:native                    the Expo projects
 *   node scripts/verify-fixtures.ts <project>… [--keep]
 *   SHADCN_BIN=… pnpm verify:fixtures     with another shadcn CLI
 *
 * `--keep` leaves the copies on disk to look at.
 */
import { spawn } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer, type Server } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";

import { readManifest } from "./lib/manifest.ts";
import { NATIVE, WEB } from "./lib/registry.ts";

const ROOT = process.cwd();
const FIXTURES = path.join(ROOT, "tests", "fixtures");
const OUTPUT = path.join(ROOT, "dist", "fixtures-registry");
const SHADCN = process.env.SHADCN_BIN ?? path.join(ROOT, "node_modules", ".bin", "shadcn");
// No prompts and no telemetry, from Expo either.
const ENV = { ...process.env, CI: "1", EXPO_NO_TELEMETRY: "1" };

const ICON = "bell";
/** Two animations by hand: one of the whole icon and one of its parts. */
const ANIMATED = ["check", "ellipsis"];
const CATEGORY = "weather";

/** Async on purpose: the registry server runs in this process. */
function run(command: string, args: string[], cwd: string) {
  console.log(`  $ ${[path.basename(command), ...args].join(" ")}`);
  return new Promise<void>((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: ["ignore", "inherit", "inherit"], env: ENV });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`\`${args.join(" ")}\` exited with ${code}`));
    });
  });
}

/** Serves the registries built from this checkout, not the published ones. */
function serve(folder: string): Promise<{ server: Server; url: string }> {
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    const file = path.join(folder, path.normalize(decodeURIComponent(pathname)));
    if (!file.endsWith(".json") || !existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { "content-type": "application/json" }).end(readFileSync(file));
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      resolve({ server, url: `http://127.0.0.1:${port}` });
    });
  });
}

async function verify(fixture: string, url: string) {
  const native = fixture.startsWith("expo-");
  const { namespace } = native ? NATIVE : WEB;
  const { icons } = readManifest(ROOT);

  // Outside the repository: the project must not see its node_modules.
  const workdir = mkdtempSync(path.join(tmpdir(), `corsair-icons-${fixture}-`));
  console.log(`\n▸ ${fixture}  (${workdir})`);
  cpSync(path.join(FIXTURES, fixture), workdir, {
    recursive: true,
    filter: (file) => !["node_modules", "dist", ".expo"].includes(path.basename(file)),
  });

  const config = path.join(workdir, "components.json");
  const components = JSON.parse(readFileSync(config, "utf8")) as Record<string, unknown>;
  const registry = `${url}/${native ? "native" : "web"}/{name}.json`;
  writeFileSync(
    config,
    JSON.stringify({ ...components, registries: { [namespace]: registry } }, null, 2)
  );

  const installed = path.join(workdir, "src", "components", "icons");
  const add = async (item: string, expected: string[]) => {
    await run(SHADCN, ["add", `${namespace}/${item}`, "--yes"], workdir);
    const files = readdirSync(installed).sort();
    const wanted = expected.map((name) => `${name}.tsx`).sort();
    if (files.join() !== wanted.join()) {
      throw new Error(`"${item}" left ${files.length} files; expected ${wanted.length}`);
    }
  };

  await run("npm", ["install", "--no-audit", "--no-fund", "--loglevel=error"], workdir);
  const weather = icons.filter(({ categories }) => categories.some((name) => name === CATEGORY));
  await add(ICON, ["icon", ICON]);
  const notices = readFileSync(path.join(ROOT, "LICENSES"), "utf8").trim();
  if (!readFileSync(path.join(installed, "icon.tsx"), "utf8").includes(notices)) {
    throw new Error("icon.tsx was installed without the notices in LICENSES");
  }
  await add(`category-${CATEGORY}`, ["icon", ICON, ...weather.map(({ name }) => name)]);
  await add("all", ["icon", ...icons.map(({ name }) => name)]);
  if (!native) {
    // An animated icon brings the engine and the static icon; React 18 has to typecheck it too.
    for (const name of ANIMATED) {
      await run(SHADCN, ["add", `${namespace}/animated-${name}`, "--yes"], workdir);
      for (const file of ["icon", name]) {
        if (!existsSync(path.join(installed, "animated", `${file}.tsx`))) {
          throw new Error(`"animated-${name}" did not leave animated/${file}.tsx`);
        }
      }
    }
  }

  if (native) {
    // Metro only bundles what the app imports.
    const lines = icons.map(({ name }) => `export * from "@/components/icons/${name}";`);
    writeFileSync(path.join(workdir, "src", "installed.ts"), `${lines.join("\n")}\n`);
  }
  await run("npm", ["run", "verify"], workdir);
  return workdir;
}

const { values, positionals: fixtures } = parseArgs({
  allowPositionals: true,
  options: { keep: { type: "boolean", default: false } },
});
const available = readdirSync(FIXTURES);
const unknown = fixtures.filter((name) => !available.includes(name));
if (fixtures.length === 0 || unknown.length > 0) {
  console.error(`Name one or more projects: ${available.join(", ")}`);
  process.exit(1);
}

rmSync(OUTPUT, { recursive: true, force: true });
for (const [file, folder] of [
  ["registry.json", "web"],
  ["registry/native/registry.json", "native"],
] as const) {
  await run(SHADCN, ["build", file, "--output", path.join(OUTPUT, folder)], ROOT);
}

const { server, url } = await serve(OUTPUT);
const results: string[] = [];
for (const fixture of fixtures) {
  try {
    const workdir = await verify(fixture, url);
    if (!values.keep) rmSync(workdir, { recursive: true, force: true });
    results.push(`✓ ${fixture}`);
  } catch (error) {
    // The copy stays on disk to look at.
    results.push(`✗ ${fixture}: ${(error as Error).message}`);
    process.exitCode = 1;
  }
}
server.close();
console.log(`\n${results.join("\n")}`);
