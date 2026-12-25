"use client";
// Generated from icons/motion/square-split-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareSplitHorizontal as SquareSplitHorizontalStatic } from "@/registry/default/components/icons/square-split-horizontal";

export const SquareSplitHorizontal = /* @__PURE__ */ createAnimatedIcon(SquareSplitHorizontalStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [5, 21],
      run: [
        [0],
        [0.11, 1],
        [0.2, -0.7],
        [0.3, 1.1],
        [0.42],
        [0.5],
        [0.6, -2, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.08],
        [0.13, 0.8],
        [0.21],
        [0.32, 1],
        [0.51],
        [0.62, -1.7, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [19, 21],
      run: [
        [0],
        [0.28],
        [0.34, 0.8],
        [0.48, 2, 0, 4],
        [0.58, -1.7, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { SquareSplitHorizontal as SquareSplitHorizontalIcon };
