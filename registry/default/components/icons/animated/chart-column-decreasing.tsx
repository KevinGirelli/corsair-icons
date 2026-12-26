"use client";
// Generated from icons/motion/chart-column-decreasing.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartColumnDecreasing as ChartColumnDecreasingStatic } from "@/registry/default/components/icons/chart-column-decreasing";

export const ChartColumnDecreasing = /* @__PURE__ */ createAnimatedIcon(ChartColumnDecreasingStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [8, 17],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 0.86],
        [0.22],
        [0.6],
        [0.67, 0, 0, 0, 1, 1.09],
        [0.76, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [13, 17],
      run: [
        [0],
        [0.2],
        [0.29, 0, 0, 0, 1, 0.78],
        [0.41],
        [0.59],
        [0.66, 0, 0, 0, 1, 1.13],
        [0.76, 0, 0, 0, 1, 0.96],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [18, 17],
      run: [
        [0],
        [0.4],
        [0.48, 0, 0, 0, 1, 1.12],
        [0.57, 0, 0, 0, 1, 0.28],
        [0.7, 0, 0, 0, 1, 0.32],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { ChartColumnDecreasing as ChartColumnDecreasingIcon };
