"use client";
// Generated from icons/motion/git-pull-request.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitPullRequest as GitPullRequestStatic } from "@/registry/default/components/icons/git-pull-request";

export const GitPullRequest = /* @__PURE__ */ createAnimatedIcon(GitPullRequestStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [6, 6],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.84],
        [0.38, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0],
        [0.24, -4, 0, 0, 1, 1, 0],
        [0.56, 0.6],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [18, 18],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0],
        [0.46, 0, -1.4, 0, 0.82, 0.82, 0],
        [0.7, 0, 0.5, 0, 1.18],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  tone: [0, 1],
});
export { GitPullRequest as GitPullRequestIcon };
