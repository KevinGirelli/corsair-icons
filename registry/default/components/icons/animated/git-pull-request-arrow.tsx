"use client";
// Generated from icons/motion/git-pull-request-arrow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitPullRequestArrow as GitPullRequestArrowStatic } from "@/registry/default/components/icons/git-pull-request-arrow";

export const GitPullRequestArrow = /* @__PURE__ */ createAnimatedIcon(GitPullRequestArrowStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3, 4],
      origin: [19, 18],
      run: [
        [0],
        [0.13, 0, 0, 6],
        [0.23, 0, 0, -2],
        [0.36, 0, 0, 10],
        [0.47, 0, 0, -3],
        [0.62, 1.8, -0.5, 8],
        [0.77, 0.5, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 1],
      origin: [5, 6],
      run: [
        [0],
        [0.21],
        [0.29, 0, 0, -2],
        [0.38],
        [0.47],
        [0.61, 0, 0, -16],
        [0.76, 0, 0, 6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { GitPullRequestArrow as GitPullRequestArrowIcon };
