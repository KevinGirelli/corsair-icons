"use client";
// Generated from icons/motion/folder-git-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderGit2 as FolderGit2Static } from "@/registry/default/components/icons/folder-git-2";

export const FolderGit2 = /* @__PURE__ */ createAnimatedIcon(FolderGit2Static, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [13, 14],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.78],
        [0.28, 0, 0, 0, 1.1],
        [0.46, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [18, 19],
      run: [
        [0],
        [0.28],
        [0.36, 0, 0, 0, 0.85],
        [0.52, 0, 0, 0, 1.2],
        [0.7, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.42],
        [0.58, -1.1],
        [0.76, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderGit2 as FolderGit2Icon };
