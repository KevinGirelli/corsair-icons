"use client";
// Generated from icons/motion/file-chart-pie.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileChartPie as FileChartPieStatic } from "@/registry/default/components/icons/file-chart-pie";

export const FileChartPie = /* @__PURE__ */ createAnimatedIcon(FileChartPieStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.22, 1, -1],
        [0.4, 1.1, -1.1],
        [0.52, -0.3, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.22, -0.9, 0.9],
        [0.4, -1, 1],
        [0.52, 0.3, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.24, 0.9, -0.9],
        [0.42, 1, -1],
        [0.56, -0.3, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { FileChartPie as FileChartPieIcon };
