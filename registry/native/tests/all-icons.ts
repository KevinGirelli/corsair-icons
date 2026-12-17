/// <reference types="node" />
import { readdirSync } from "fs";
import { join } from "path";
import type { ComponentType } from "react";

import type { IconProps } from "@/registry/native/components/icons/icon";

const FOLDER = join(__dirname, "../components/icons");

/** Every generated icon: its file name and its component. */
export function allIcons(): [name: string, Icon: ComponentType<IconProps>][] {
  return readdirSync(FOLDER)
    .filter((file) => file.endsWith(".tsx") && file !== "icon.tsx")
    .map((file) => {
      const name = file.slice(0, -".tsx".length);
      const exported = Object.values(
        require(join(FOLDER, file)) as Record<string, ComponentType<IconProps>>
      );
      const [Icon, alias] = exported;
      // `Bell` and `BellIcon` are the same component.
      if (!Icon || exported.length !== 2 || alias !== Icon) throw new Error(`${file} exports`);
      return [name, Icon];
    });
}
