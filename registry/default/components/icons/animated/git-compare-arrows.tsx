"use client";
// Generated from icons/motion/git-compare-arrows.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitCompareArrows as GitCompareArrowsStatic } from "@/registry/default/components/icons/git-compare-arrows";

export const GitCompareArrows = /* @__PURE__ */ createAnimatedIcon(GitCompareArrowsStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [19, 18],
      run: [
        [0],
        [0.12, -1.1],
        [0.23, 0.9],
        [0.34, 0.8],
        [0.46, 0.5, 0, -5],
        [0.57, 0.5, 0, -5],
        [0.72, 1.6, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [12, 6],
      run: [
        [0],
        [0.12, -1.1, 0, 0, 1, 1.08],
        [0.23, 0.9, 0, 0, 1, 0.92],
        [0.34, 0.8],
        [0.46, -0.519, 0.656, -5, 1, 1.08],
        [0.57, -0.519, 0.656, -5, 1, 0.8],
        [0.72, 2.454, -0.459, 4, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0, 4],
      origin: [5, 6],
      run: [
        [0],
        [0.12, -0.6],
        [0.23, 1.5],
        [0.34, -1.1],
        [0.46, -0.5, 0, -5],
        [0.57, -0.5, 0, -5],
        [0.72, -1.6, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [5],
      origin: [12, 18],
      run: [
        [0],
        [0.12, -0.6, 0, 0, 1, 1.08],
        [0.23, 1.5, 0, 0, 1, 0.92],
        [0.34, -1.1],
        [0.46, 0.519, -0.656, -5, 1, 1.08],
        [0.57, 0.519, -0.656, -5, 1, 0.8],
        [0.72, -2.454, 0.459, 4, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { GitCompareArrows as GitCompareArrowsIcon };
