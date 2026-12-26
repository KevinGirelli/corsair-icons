"use client";
// Generated from icons/motion/chart-area.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartArea as ChartAreaStatic } from "@/registry/default/components/icons/chart-area";

export const ChartArea = /* @__PURE__ */ createAnimatedIcon(ChartAreaStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [19, 17],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.14],
        [0.22, 0, 0, 0, 1, 0.97],
        [0.36, 0, 0, 0, 1, 1.2],
        [0.5, 0, 0, 9, 1, 1.1],
        [0.66, 0, 0, 6, 1, 1.16],
        [0.74, 0, 0, 0, 1, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { ChartArea as ChartAreaIcon };
