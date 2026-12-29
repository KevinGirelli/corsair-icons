"use client";
// Generated from icons/motion/git-merge-conflict.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitMergeConflict as GitMergeConflictStatic } from "@/registry/default/components/icons/git-merge-conflict";

export const GitMergeConflict = /* @__PURE__ */ createAnimatedIcon(GitMergeConflictStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.12, 1.3],
        [0.22, -0.2],
        [0.34, 0.1],
        [0.46, 0.6],
        [0.58, 0.5],
        [0.73, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2, 3],
      origin: [6, 6],
      run: [
        [0],
        [0.12, 1.3],
        [0.22, -0.2],
        [0.34, 0.1, 0, 0, 0.84],
        [0.46, 0.6],
        [0.58, 0.5, 0, 0, 0.8],
        [0.73, -1.8, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0, 4],
      origin: [18, 18],
      run: [
        [0],
        [0.12],
        [0.23, -1.3],
        [0.34, 0.3],
        [0.46, -0.6],
        [0.58, -0.5],
        [0.73, 1.8, 0, 2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { GitMergeConflict as GitMergeConflictIcon };
