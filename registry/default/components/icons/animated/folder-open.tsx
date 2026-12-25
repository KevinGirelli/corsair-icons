"use client";
// Generated from icons/motion/folder-open.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderOpen as FolderOpenStatic } from "@/registry/default/components/icons/folder-open";

export const FolderOpen = /* @__PURE__ */ createAnimatedIcon(FolderOpenStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11, 20],
      run: [
        [0],
        [0.22, 0, 0, -2, 0.95, 1.08],
        [0.46, 0, 0, 1.5, 1.06, 0.91],
        [0.64, 0, 0, 0, 0.98, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FolderOpen as FolderOpenIcon };
