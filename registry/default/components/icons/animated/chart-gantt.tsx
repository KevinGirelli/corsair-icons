"use client";
// Generated from icons/motion/chart-gantt.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartGantt as ChartGanttStatic } from "@/registry/default/components/icons/chart-gantt";

export const ChartGantt = /* @__PURE__ */ createAnimatedIcon(ChartGanttStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 6],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.18, 1],
        [0.36, 0, 0, 0, 1.18, 1],
        [0.48, 0, 0, 0, 1.36, 1],
        [0.72, 0, 0, 0, 1.36, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.08],
        [0.2, 1.2],
        [0.42, 1.2],
        [0.54, 2.4],
        [0.72, 2.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.16],
        [0.28, 1.2],
        [0.49, 1.2],
        [0.61, 2.5],
        [0.72, 2.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ChartGantt as ChartGanttIcon };
