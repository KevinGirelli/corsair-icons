"use client";
// Generated from icons/motion/folder-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderX as FolderXStatic } from "@/registry/default/components/icons/folder-x";

export const FolderX = /* @__PURE__ */ createAnimatedIcon(FolderXStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [9.5, 10.5],
      run: [
        [0],
        [0.2, 0, 0, 16],
        [0.36, 0, 0, 5],
        [0.5, 0, 0, 14],
        [0.72, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.08],
        [0.26, -1.1, 0, 2],
        [0.42, 0.8, 0, -1.5],
        [0.6, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FolderX as FolderXIcon };
