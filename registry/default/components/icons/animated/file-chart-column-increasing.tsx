"use client";
// Generated from icons/motion/file-chart-column-increasing.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileChartColumnIncreasing as FileChartColumnIncreasingStatic } from "@/registry/default/components/icons/file-chart-column-increasing";

export const FileChartColumnIncreasing = /* @__PURE__ */ createAnimatedIcon(FileChartColumnIncreasingStatic, {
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
        [0.24, 0, 0, 0, 1, 1.9],
        [0.36, 0, 0, 0, 1, 1.85],
        [0.56, 0, 0, 0, 1, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 19],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 0.86],
        [0.4, 0, 0, 0, 1, 0.86],
        [0.58, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [16, 19],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 0.4],
        [0.4, 0, 0, 0, 1, 0.42],
        [0.58, 0, 0, 0, 1, 1.08],
        [0.74, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      origin: [4, 22],
      run: [
        [0],
        [0.24, 0, 1.1, 2.5],
        [0.4, 0, 1.1, 2.5],
        [0.6, 0, 0, -3],
        [0.78, 0, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FileChartColumnIncreasing as FileChartColumnIncreasingIcon };
