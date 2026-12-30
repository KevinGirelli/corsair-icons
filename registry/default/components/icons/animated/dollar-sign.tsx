"use client";
// Generated from icons/motion/dollar-sign.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DollarSign as DollarSignStatic } from "@/registry/default/components/icons/dollar-sign";

export const DollarSign = /* @__PURE__ */ createAnimatedIcon(DollarSignStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0.4, 5],
        [0.3, 0, -0.5, -6],
        [0.45, 0, 0.7, 8],
        [0.6, 0, -0.4, 0, 0.86, 1],
        [0.77, 0, 0, -9],
        [0.9, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, 0, -2],
        [0.3, 0, 0, 2],
        [0.45, 0, 0, -3, 1, 1.05],
        [0.6, 0, 0, 0, 1, 0.92],
        [0.77, 0, 0, 3],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.45, 0.4],
        [0.6],
        [0.77, -1.1, 0, -3],
        [0.9, -0.2, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { DollarSign as DollarSignIcon };
