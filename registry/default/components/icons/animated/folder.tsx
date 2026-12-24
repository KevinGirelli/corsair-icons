"use client";
// Generated from icons/motion/folder.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Folder as FolderStatic } from "@/registry/default/components/icons/folder";

export const Folder = /* @__PURE__ */ createAnimatedIcon(FolderStatic, {
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.35, 0, 0, 0, 1.04, 0.9],
        [0.7, 0, 0, 0, 0.98, 1.05],
        [1],
      ],
    },
  ],
});
export { Folder as FolderIcon };
