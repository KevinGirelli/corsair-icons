"use client";
// Generated from icons/motion/chart-pie.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartPie as ChartPieStatic } from "@/registry/default/components/icons/chart-pie";

export const ChartPie = /* @__PURE__ */ createAnimatedIcon(ChartPieStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0.8, -28],
        [0.26, 0, 0.8, -28],
        [0.5, 0, -1.4, 200, 0.88],
        [0.72, 0, 0.8, 345, 1.02, 0.96],
        [1, 0, 0, 360],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ChartPie as ChartPieIcon };
