"use client";
// Generated from icons/motion/git-fork.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitFork as GitForkStatic } from "@/registry/default/components/icons/git-fork";

export const GitFork = /* @__PURE__ */ createAnimatedIcon(GitForkStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.13, 0, 1.1],
        [0.29, 0, 1.1],
        [0.43, 0, -0.5],
        [0.53, 0, 0.9],
        [0.63, 0, -0.5],
        [0.75, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [3, 4],
      origin: [12, 11],
      run: [
        [0],
        [0.13, 1.095, 1.086, 9],
        [0.29, -1.095, 1.086, -9],
        [0.43, 0.853, -0.548, 7],
        [0.53, -0.732, 0.838, -6],
        [0.63, 0.732, -0.562, 6],
        [0.75, -0.488, 0.617, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [6, 9],
      run: [
        [0],
        [0.13, 1.504, 0.033, -11],
        [0.29, -1.356, 1.91, 11],
        [0.43, 1.163, -1.437, -15],
        [0.53, -0.926, 1.303, 16],
        [0.63, 0.992, -1.351, -16],
        [0.75, -0.618, 0.972, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [2],
      origin: [18, 9],
      run: [
        [0],
        [0.13, 1.356, 1.91, -11],
        [0.29, -1.504, 0.033, 11],
        [0.43, 1.073, 0.025, -15],
        [0.53, -0.992, 0.049, 16],
        [0.63, 0.926, -0.097, -16],
        [0.75, -0.647, 0.135, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { GitFork as GitForkIcon };
