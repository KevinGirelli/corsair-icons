"use client";
// Generated from icons/motion/shower-head.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShowerHead as ShowerHeadStatic } from "@/registry/default/components/icons/shower-head";

export const ShowerHead = /* @__PURE__ */ createAnimatedIcon(ShowerHeadStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3, 4, 5, 6, 7, 8, 9],
      origin: [10, 10],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.05],
        [0.23, 0, 0, 0, 0.96],
        [0.35, 0, 0, 0, 1.07],
        [0.49, 0, 0, 0, 0.93],
        [0.64, 0, 0, 0, 1.13],
        [0.82, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [4, 4],
      run: [
        [0],
        [0.12, 0, 0, 1.5, 1.02],
        [0.23, 0, 0, -2, 0.98],
        [0.35, 0, 0, 2, 1.02],
        [0.49, 0, 0, -3, 0.92],
        [0.64, 0, 0, 1, 1.04],
        [0.82, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [5, 5],
      run: [
        [0],
        [0.23, 0, 0, 1],
        [0.35, 0, 0, -1.5],
        [0.49, 0, 0, 3],
        [0.65, 0, 0, -6],
        [0.83, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ShowerHead as ShowerHeadIcon };
