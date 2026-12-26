"use client";
// Generated from icons/motion/chart-bar-decreasing.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartBarDecreasing as ChartBarDecreasingStatic } from "@/registry/default/components/icons/chart-bar-decreasing";

export const ChartBarDecreasing = /* @__PURE__ */ createAnimatedIcon(ChartBarDecreasingStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [7, 6],
      run: [
        [0],
        [0.08, 0, 0, 0, 1.06, 1],
        [0.15, 0, 0, 0, 0.82, 1],
        [0.72, 0, 0, 0, 0.84, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [1],
      origin: [7, 11],
      run: [
        [0],
        [0.24],
        [0.3, 0, 0, 0, 1.06, 1],
        [0.37, 0, 0, 0, 0.67, 1],
        [0.72, 0, 0, 0, 0.7, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2],
      origin: [7, 16],
      run: [
        [0],
        [0.44],
        [0.51, 0, 0, 0, 1.12, 1],
        [0.59, 0, 0, 0, 0.28, 1],
        [0.72, 0, 0, 0, 0.32, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { ChartBarDecreasing as ChartBarDecreasingIcon };
