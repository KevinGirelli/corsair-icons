"use client";
// Generated from icons/motion/git-pull-request-draft.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitPullRequestDraft as GitPullRequestDraftStatic } from "@/registry/default/components/icons/git-pull-request-draft";

export const GitPullRequestDraft = /* @__PURE__ */ createAnimatedIcon(GitPullRequestDraftStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [18, 10],
      run: [
        [0],
        [0.12, 0, 1.2, 0, 1, 1, 0],
        [0.15, 0, -0.8, 0, 1, 1, 0],
        [0.26],
        [0.52, 0, -0.4, 0, 1.1],
        [0.64, 0, 1.2, 0, 1, 1, 0],
        [0.67, 0, -0.8, 0, 1, 1, 0],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", 0.7],
    },
    {
      parts: [2],
      origin: [18, 5],
      run: [
        [0],
        [0.2],
        [0.32, 0, 1.2, 0, 1, 1, 0],
        [0.35, 0, -1.6, 0, 1, 1, 0],
        [0.48],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [18, 21],
      run: [
        [0],
        [0.11],
        [0.2, 0, 0, 0, 1.04, 0.93],
        [0.33],
        [0.42, 0, 0, 0, 1.04, 0.94],
        [0.62],
        [0.74, 0, 0, 0, 1.05, 0.88],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1, 4],
      origin: [6, 21],
      run: [
        [0],
        [0.11],
        [0.2, 0, 0, 4],
        [0.33, 0, 0, 1],
        [0.42, 0, 0, 5],
        [0.62, 0, 0, 2],
        [0.75, 0, -1, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { GitPullRequestDraft as GitPullRequestDraftIcon };
