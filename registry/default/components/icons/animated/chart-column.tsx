"use client";
// Generated from icons/motion/chart-column.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartColumn as ChartColumnStatic } from "@/registry/default/components/icons/chart-column";

export const ChartColumn = /* @__PURE__ */ createAnimatedIcon(ChartColumnStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 17],
      run: [
        [0],
        [0.224, 0, 0, 0, 1, 0.12],
        [0.288, 0, 0, 0, 1, 0.12],
        [0.576, 0, 0, 0, 1, 1.14],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 17],
      run: [
        [0],
        [0.1],
        [0.324, 0, 0, 0, 1, 0.12],
        [0.388, 0, 0, 0, 1, 0.12],
        [0.676, 0, 0, 0, 1, 1.14],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 17],
      run: [
        [0],
        [0.2],
        [0.424, 0, 0, 0, 1, 0.12],
        [0.488, 0, 0, 0, 1, 0.12],
        [0.776, 0, 0, 0, 1, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { ChartColumn as ChartColumnIcon };
