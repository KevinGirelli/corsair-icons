"use client";
// Generated from icons/motion/chart-network.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartNetwork as ChartNetworkStatic } from "@/registry/default/components/icons/chart-network";

export const ChartNetwork = /* @__PURE__ */ createAnimatedIcon(ChartNetworkStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 5],
      origin: [9, 15],
      run: [
        [0],
        [0.14, 0, 0, 6],
        [0.24, 0, 0, 2],
        [0.38, 0, 0, 9],
        [0.5, 0, 0, 9],
        [0.59, 0, 0, 2],
        [0.68, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 4],
      origin: [16, 12],
      run: [
        [0],
        [0.14, 0.28, 0.75, 11],
        [0.24, 0.1, 0.25, 4],
        [0.38, 0.38, 1.13, 16],
        [0.5, 0.38, 1.13, 16],
        [0.59, 0.1, 0.25, 4],
        [0.68, -0.35, -0.72, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 6],
      run: [
        [0],
        [0.14, 1.49, 0.1, 7],
        [0.24, 0.53, -0.02, 2],
        [0.38, 2.19, 0.26, 10],
        [0.5, 2.19, 0.26, 10],
        [0.59, 0.53, -0.02, 2],
        [0.68, -0.96, -0.26, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ChartNetwork as ChartNetworkIcon };
