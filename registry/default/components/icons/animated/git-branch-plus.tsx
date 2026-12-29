"use client";
// Generated from icons/motion/git-branch-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitBranchPlus as GitBranchPlusStatic } from "@/registry/default/components/icons/git-branch-plus";

export const GitBranchPlus = /* @__PURE__ */ createAnimatedIcon(GitBranchPlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [10.5, 10.5],
      run: [
        [0],
        [0.11, 0.512, 0.332, 4],
        [0.21, -0.534, -0.296, -4],
        [0.33, 0.759, 0.511, 6],
        [0.44, -0.671, -0.364, -5],
        [0.57],
        [0.7, -0.331, -0.189, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [15, 6],
      run: [
        [0],
        [0.11, 0.815, 0.657, -2],
        [0.21, -0.859, -0.599, 2],
        [0.33, 1.205, 1.006, -2],
        [0.44, -1.08, -0.739, 3],
        [0.57],
        [0.7, -0.532, -0.381, 5.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [4, 5],
      origin: [18, 14],
      run: [
        [0],
        [0.11, 0, 0, -9],
        [0.21, 0, 0, 9],
        [0.33, 0, 0, -14],
        [0.44, 0, 0, 12],
        [0.58],
        [0.71, 0, 2.4, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { GitBranchPlus as GitBranchPlusIcon };
