/** Draws icons outside a browser, with the components an app installs. */
import path from "node:path";

import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

import type { IconRecord } from "./manifest.ts";

export interface DrawOptions {
  size?: number;
  variant?: string;
}

/** The markup of one icon, as the component renders it. */
export type Draw = (options?: DrawOptions) => string;

const FOLDER = "/registry/default/components/icons";

/** Loads the web components of these icons, by icon name. */
export async function loadIcons(root: string, icons: IconRecord[]): Promise<Map<string, Draw>> {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    resolve: { alias: { "@": path.resolve(root) } },
  });
  try {
    const draws = icons.map(async ({ name, component }): Promise<[string, Draw]> => {
      const module = await server.ssrLoadModule(`${FOLDER}/${name}.tsx`);
      const Icon = module[component] as ComponentType<DrawOptions>;
      return [name, (options = {}) => renderToStaticMarkup(createElement(Icon, options))];
    });
    return new Map(await Promise.all(draws));
  } finally {
    await server.close();
  }
}
