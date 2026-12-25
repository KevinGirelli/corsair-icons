"use client";
// Generated from icons/motion/file-chart-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileChartLine as FileChartLineStatic } from "@/registry/default/components/icons/file-chart-line";

export const FileChartLine = /* @__PURE__ */ createAnimatedIcon(FileChartLineStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [8, 17],
      run: [
        [0],
        [0.22, 0, 0, 14],
        [0.4, 0, 0, 14],
        [0.58, 0, 0, -12],
        [0.74, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.22, 0, 1.1, 2.5],
        [0.42, 0, 1.1, 2.5],
        [0.6, 0, -0.7, -3],
        [0.76, 0, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FileChartLine as FileChartLineIcon };
