"use client";
// Generated from icons/motion/git-compare.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitCompare as GitCompareStatic } from "@/registry/default/components/icons/git-compare";

export const GitCompare = /* @__PURE__ */ createAnimatedIcon(GitCompareStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [18, 18],
      run: [
        [0],
        [0.13, -1.295, 0.719, 11],
        [0.26, -2.216, 1.117, 24],
        [0.4, -1.064, 0.551, 7],
        [0.52, -1.764, 0.523, 16],
        [0.66, 2.247, 0.443, -3],
        [0.79, 0.056, 0.726, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1, 3],
      origin: [6, 6],
      run: [
        [0],
        [0.13, 1.295, -0.719, 11],
        [0.26, 2.216, -1.117, 24],
        [0.4, 1.064, -0.551, 7],
        [0.52, 1.764, -0.523, 16],
        [0.66, -2.247, -0.443, -3],
        [0.79, -0.056, -0.726, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { GitCompare as GitCompareIcon };
