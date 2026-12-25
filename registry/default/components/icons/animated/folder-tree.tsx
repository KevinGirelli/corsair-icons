"use client";
// Generated from icons/motion/folder-tree.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderTree as FolderTreeStatic } from "@/registry/default/components/icons/folder-tree";

export const FolderTree = /* @__PURE__ */ createAnimatedIcon(FolderTreeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [3, 3],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.84],
        [0.4, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [3, 7],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.78],
        [0.34, 0, 0, 0, 1.14],
        [0.52, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 7],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.8],
        [0.4, 0, 0, 0, 1.1],
        [0.58, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 18],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.8],
        [0.52, 0, 0, 0, 1.1],
        [0.68, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FolderTree as FolderTreeIcon };
