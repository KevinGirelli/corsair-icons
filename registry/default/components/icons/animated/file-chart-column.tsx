"use client";
// Generated from icons/motion/file-chart-column.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileChartColumn as FileChartColumnStatic } from "@/registry/default/components/icons/file-chart-column";

export const FileChartColumn = /* @__PURE__ */ createAnimatedIcon(FileChartColumnStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [8, 19],
      run: [
        [0],
        [0.22, 0, 0, 0, 1, 1.8],
        [0.36, 0, 0, 0, 1, 1.7],
        [0.56, 0, 0, 0, 1, 0.85],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 19],
      run: [
        [0],
        [0.22, 0, 0, 0, 1, 0.45],
        [0.36, 0, 0, 0, 1, 0.5],
        [0.54, 0, 0, 0, 1, 1.14],
        [0.7, 0, 0, 0, 1, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: [16, 19],
      run: [
        [0],
        [0.22, 0, 0, 0, 1, 1.5],
        [0.36, 0, 0, 0, 1, 1.42],
        [0.56, 0, 0, 0, 1, 0.85],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      run: [
        [0],
        [0.42],
        [0.56, 0, -1.2],
        [0.72, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FileChartColumn as FileChartColumnIcon };
