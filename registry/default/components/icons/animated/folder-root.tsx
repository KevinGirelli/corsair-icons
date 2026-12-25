"use client";
// Generated from icons/motion/folder-root.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderRoot as FolderRootStatic } from "@/registry/default/components/icons/folder-root";

export const FolderRoot = /* @__PURE__ */ createAnimatedIcon(FolderRootStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.22, 0, 1.4],
        [0.46, 0, -1.5],
        [0.64, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.22, 0, 0, 0, 1, 0.767],
        [0.46, 0, 0, 0, 1, 1.25],
        [0.64, 0, 0, 0, 1, 0.933],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.22, 0, 0, 0, 1.03, 0.95],
        [0.48, 0, 0, 0, 0.98, 1.08],
        [0.68, 0, 0, 0, 1, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FolderRoot as FolderRootIcon };
