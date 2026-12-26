"use client";
// Generated from icons/motion/chart-no-axes-column.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartNoAxesColumn as ChartNoAxesColumnStatic } from "@/registry/default/components/icons/chart-no-axes-column";

export const ChartNoAxesColumn = /* @__PURE__ */ createAnimatedIcon(ChartNoAxesColumnStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.07, 0, 0, 0, 1, 1.06],
        [0.14, 0, 0, 0, 1, 0.3],
        [0.7, 0, 0, 0, 1, 0.36],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [0],
      origin: [5, 21],
      run: [
        [0],
        [0.16],
        [0.26, 0, 0, 0, 1, 1.45],
        [0.34, 0, 0, 0, 1, 1.42],
        [0.41, 0, 0, 0, 1, 0.3],
        [0.7, 0, 0, 0, 1, 0.36],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2],
      origin: [19, 21],
      run: [
        [0],
        [0.42],
        [0.52, 0, 0, 0, 1, 1.32],
        [0.6, 0, 0, 0, 1, 1.3],
        [0.67, 0, 0, 0, 1, 0.3],
        [0.72, 0, 0, 0, 1, 0.34],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { ChartNoAxesColumn as ChartNoAxesColumnIcon };
