"use client";
// Generated from icons/motion/chart-column.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartColumn as ChartColumnStatic } from "@/registry/default/components/icons/chart-column";

export const ChartColumn = /* @__PURE__ */ createAnimatedIcon(ChartColumnStatic, {
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      parts: [3],
      origin: [12, 17],
      run: [
        [0],
        [0.3, 0, 0, 0, 1, 0.3],
        [0.6],
        [1],
      ],
    },
    {
      parts: [2],
      origin: [12, 17],
      run: [
        [0],
        [0.2],
        [0.5, 0, 0, 0, 1, 0.3],
        [0.8],
        [1],
      ],
    },
    {
      parts: [1],
      origin: [12, 17],
      run: [
        [0],
        [0.4],
        [0.7, 0, 0, 0, 1, 0.3],
        [1],
      ],
    },
  ],
});
export { ChartColumn as ChartColumnIcon };
