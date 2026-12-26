"use client";
// Generated from icons/motion/chart-bar-stacked.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartBarStacked as ChartBarStackedStatic } from "@/registry/default/components/icons/chart-bar-stacked";

export const ChartBarStacked = /* @__PURE__ */ createAnimatedIcon(ChartBarStackedStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.12, -2],
        [0.24, -1.4],
        [0.34, 1],
        [0.46, 0.8],
        [0.56, -4.4],
        [0.72, -3.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12, 1.5],
        [0.24, 1],
        [0.34, -0.5],
        [0.46, -0.4],
        [0.56, 1.8],
        [0.72, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3, 4],
      origin: [7, 11],
      run: [
        [0],
        [0.22],
        [0.32, 0, 0, 0, 1.08, 1],
        [0.46, 0, 0, 0, 1.07, 1],
        [0.56, 0, 0, 0, 1.11, 1],
        [0.72, 0, 0, 0, 1.09, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ChartBarStacked as ChartBarStackedIcon };
