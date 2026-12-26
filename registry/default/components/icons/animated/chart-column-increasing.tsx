"use client";
// Generated from icons/motion/chart-column-increasing.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartColumnIncreasing as ChartColumnIncreasingStatic } from "@/registry/default/components/icons/chart-column-increasing";

export const ChartColumnIncreasing = /* @__PURE__ */ createAnimatedIcon(ChartColumnIncreasingStatic, {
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
        [0.08, 0, 0, 0, 1, 0.6],
        [0.2, 0, 0, 0, 1, 1.36],
        [0.32, 0, 0, 0, 1, 1.33],
        [0.42],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [13, 17],
      run: [
        [0],
        [0.14],
        [0.24, 0, 0, 0, 1, 0.8],
        [0.36, 0, 0, 0, 1, 1.16],
        [0.48, 0, 0, 0, 1, 1.14],
        [0.58],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [18, 17],
      run: [
        [0],
        [0.3],
        [0.42, 0, 0, 0, 1, 0.88],
        [0.54, 0, 0, 0, 1, 1.18],
        [0.61, 0, 0, 0, 1, 1.1],
        [0.68, 0, 0, 0, 1, 1.18],
        [0.75, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { ChartColumnIncreasing as ChartColumnIncreasingIcon };
