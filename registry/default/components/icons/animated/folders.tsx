"use client";
// Generated from icons/motion/folders.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Folders as FoldersStatic } from "@/registry/default/components/icons/folders";

export const Folders = /* @__PURE__ */ createAnimatedIcon(FoldersStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [14, 16],
      run: [
        [0],
        [0.14, 0, 0.7],
        [0.34, 0.5, -1.5, 3],
        [0.54, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.16],
        [0.36, 1.4, -1.2],
        [0.56, -0.4, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Folders as FoldersIcon };
