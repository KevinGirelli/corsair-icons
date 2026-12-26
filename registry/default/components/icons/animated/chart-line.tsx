"use client";
// Generated from icons/motion/chart-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartLine as ChartLineStatic } from "@/registry/default/components/icons/chart-line";

export const ChartLine = /* @__PURE__ */ createAnimatedIcon(ChartLineStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [14, 14],
      run: [
        [0],
        [0.1, 0, 0, 14],
        [0.18, 0, 0, 12],
        [0.28, 0, 0, 28],
        [0.36, 0, 0, 26],
        [0.47, 0, 0, 42],
        [0.62, 0, 0, 43],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
    {
      parts: [4],
      origin: [10, 10],
      run: [
        [0],
        [0.36],
        [0.47, 0, 0, 14],
        [0.62, 0, 0, 16],
        [0.72, 0, 0, -18],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [1],
      ],
    },
    {
      parts: [1],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M19 9L14 14", opacity: "0" },
    ],
    [
      "path",
      { d: "M14 14L10 10", opacity: "0" },
    ],
    [
      "path",
      { d: "M10 10L7 13", opacity: "0" },
    ],
  ],
});
export { ChartLine as ChartLineIcon };
