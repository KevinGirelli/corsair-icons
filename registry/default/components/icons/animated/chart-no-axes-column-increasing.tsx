"use client";
// Generated from icons/motion/chart-no-axes-column-increasing.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartNoAxesColumnIncreasing as ChartNoAxesColumnIncreasingStatic } from "@/registry/default/components/icons/chart-no-axes-column-increasing";

export const ChartNoAxesColumnIncreasing = /* @__PURE__ */ createAnimatedIcon(ChartNoAxesColumnIncreasingStatic, {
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
        [0.06, 0, 0, 0, 1, 0.8],
        [0.18, 0, -2.5],
        [0.3, 0, 0, 0, 1, 0.8],
        [0.42, 0, -2.5],
        [0.54, 0, 0, 0, 1, 0.8],
        [0.66],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.24],
        [0.32, 0, 0, 0, 1, 0.86],
        [0.46, 0, -2],
        [0.6, 0, 0, 0, 1, 0.88],
        [0.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [19, 21],
      run: [
        [0],
        [0.44],
        [0.62, 0, 0, 0, 1, 1.1],
        [0.74, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ChartNoAxesColumnIncreasing as ChartNoAxesColumnIncreasingIcon };
