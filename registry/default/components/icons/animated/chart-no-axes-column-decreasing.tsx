"use client";
// Generated from icons/motion/chart-no-axes-column-decreasing.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartNoAxesColumnDecreasing as ChartNoAxesColumnDecreasingStatic } from "@/registry/default/components/icons/chart-no-axes-column-decreasing";

export const ChartNoAxesColumnDecreasing = /* @__PURE__ */ createAnimatedIcon(ChartNoAxesColumnDecreasingStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5, 21],
      run: [
        [0],
        [0.16, 0, 0, 9],
        [0.28, 0, 0, 7],
        [0.44, 0, 0, 14],
        [0.66, 0, 0, 13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.08],
        [0.24, 0, 0, 7],
        [0.36, 0, 0, 5],
        [0.52, 0, 0, 11],
        [0.68, 0, 0, 10],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [19, 21],
      run: [
        [0],
        [0.36],
        [0.48, 0, 0, 7],
        [0.58, 0, 0, 4],
        [0.7, 0, 0, 7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { ChartNoAxesColumnDecreasing as ChartNoAxesColumnDecreasingIcon };
