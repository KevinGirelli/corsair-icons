"use client";
// Generated from icons/motion/chart-bar-big.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartBarBig as ChartBarBigStatic } from "@/registry/default/components/icons/chart-bar-big";

export const ChartBarBig = /* @__PURE__ */ createAnimatedIcon(ChartBarBigStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [7, 7],
      run: [
        [0],
        [0.09, 0, 0, 0, 0.84, 1],
        [0.2],
        [0.3, 0, 0, 0, 0.82, 1],
        [0.42, 0, 0, 0, 0.82, 1],
        [0.52, 0, 0, 0, 1.22, 1],
        [0.7, 0, 0, 0, 1.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [7, 15],
      run: [
        [0],
        [0.09, 0, 0, 0, 0.84, 1],
        [0.2],
        [0.3, 0, 0, 0, 0.82, 1],
        [0.42, 0, 0, 0, 0.82, 1],
        [0.52, 0, 0, 0, 1.18, 1],
        [0.68, 0, 0, 0, 0.86, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ChartBarBig as ChartBarBigIcon };
