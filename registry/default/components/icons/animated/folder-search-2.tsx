"use client";
// Generated from icons/motion/folder-search-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderSearch2 as FolderSearch2Static } from "@/registry/default/components/icons/folder-search-2";

export const FolderSearch2 = /* @__PURE__ */ createAnimatedIcon(FolderSearch2Static, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [15, 16],
      run: [
        [0],
        [0.2, 0, 0, -20],
        [0.46, 0.5, 0.7, 20],
        [0.66, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.1],
        [0.28, -0.6, 0.4],
        [0.54, 1.1],
        [0.74, -0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { FolderSearch2 as FolderSearch2Icon };
