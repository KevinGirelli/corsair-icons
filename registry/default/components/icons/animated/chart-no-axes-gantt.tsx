"use client";
// Generated from icons/motion/chart-no-axes-gantt.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartNoAxesGantt as ChartNoAxesGanttStatic } from "@/registry/default/components/icons/chart-no-axes-gantt";

export const ChartNoAxesGantt = /* @__PURE__ */ createAnimatedIcon(ChartNoAxesGanttStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.12, 1.2],
        [0.26, 1.2],
        [0.38, 2.4],
        [0.72, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.1],
        [0.2, 1.2],
        [0.36, 1.2],
        [0.47, 2.4],
        [0.72, 2.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.5],
        [0.58, 0.7],
        [0.7, -1.8],
        [0.78, -1.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { ChartNoAxesGantt as ChartNoAxesGanttIcon };
