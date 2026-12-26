"use client";
// Generated from icons/motion/chart-column-stacked.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartColumnStacked as ChartColumnStackedStatic } from "@/registry/default/components/icons/chart-column-stacked";

export const ChartColumnStacked = /* @__PURE__ */ createAnimatedIcon(ChartColumnStackedStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.2, 0, 2.6],
        [0.38, 0, 4.4],
        [0.46, 0, 4.4],
        [0.64, 0, 2],
        [0.72, 0, 2.3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.08],
        [0.26, 0, -0.9],
        [0.42, 0, -1.5],
        [0.48, 0, -1.5],
        [0.64, 0, 0.5],
        [0.72, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { ChartColumnStacked as ChartColumnStackedIcon };
