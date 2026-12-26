"use client";
// Generated from icons/motion/square-chart-gantt.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareChartGantt as SquareChartGanttStatic } from "@/registry/default/components/icons/square-chart-gantt";

export const SquareChartGantt = /* @__PURE__ */ createAnimatedIcon(SquareChartGanttStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, 1.6],
        [0.38, 1.6],
        [0.58, -2.4],
        [0.72, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.06],
        [0.24, -1.6],
        [0.4, -1.6],
        [0.62, 2.5],
        [0.72, 2.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.24],
        [0.46, -2.5],
        [0.64, 1.6],
        [0.74, 1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { SquareChartGantt as SquareChartGanttIcon };
