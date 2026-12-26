"use client";
// Generated from icons/motion/chart-bar.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartBar as ChartBarStatic } from "@/registry/default/components/icons/chart-bar";

export const ChartBar = /* @__PURE__ */ createAnimatedIcon(ChartBarStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [7, 11],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.24, 1],
        [0.28, 0, 0, 0, 1.16, 1],
        [0.7, 0, 0, 0, 1.18, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [7, 16],
      run: [
        [0],
        [0.22],
        [0.36, 0, 0, 0, 1.42, 1],
        [0.48, 0, 0, 0, 1.34, 1],
        [0.7, 0, 0, 0, 1.36, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [7, 6],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.7, 1],
        [0.26, 0, 0, 0, 0.7, 1],
        [0.38, 0, 0, 0, 0.36, 1],
        [0.7, 0, 0, 0, 0.3, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { ChartBar as ChartBarIcon };
