"use client";
// Generated from icons/motion/git-branch.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitBranch as GitBranchStatic } from "@/registry/default/components/icons/git-branch";

export const GitBranch = /* @__PURE__ */ createAnimatedIcon(GitBranchStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10.5, 10.5],
      run: [
        [0],
        [0.13, 0.512, 0.332, 4],
        [0.25, 0.259, 0.162, 2],
        [0.4, 1, 0.699, 8],
        [0.52, 0.759, 0.511, 6],
        [0.66, -0.948, -0.493, -7],
        [0.79, 0.386, 0.246, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [15, 6],
      run: [
        [0],
        [0.13, 0.845, 0.659, -10],
        [0.25, 0.413, 0.321, 12],
        [0.4, 1.687, 1.384, -10],
        [0.52, 1.205, 1.006, 18],
        [0.66, -1.357, -1.029, 15],
        [0.79, 0.616, 0.487, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { GitBranch as GitBranchIcon };
