"use client";
// Generated from icons/motion/git-pull-request-closed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitPullRequestClosed as GitPullRequestClosedStatic } from "@/registry/default/components/icons/git-pull-request-closed";

export const GitPullRequestClosed = /* @__PURE__ */ createAnimatedIcon(GitPullRequestClosedStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3, 5],
      origin: [6, 21],
      run: [
        [0],
        [0.13, 0, 0, -6],
        [0.25, 0, 0, 9],
        [0.37, 0, 0, -9],
        [0.49, 0, 0, 11],
        [0.63, 0, 0, 5],
        [0.78, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 1, 2, 4],
      origin: [18, 12],
      run: [
        [0],
        [0.13, 0, -1.2],
        [0.25, 0, 1, 6],
        [0.37, 0, -0.8, -5],
        [0.49, 1, 1, -8],
        [0.64, 0.9, -2.2, 18],
        [0.79, 0.6, 0.8, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { GitPullRequestClosed as GitPullRequestClosedIcon };
