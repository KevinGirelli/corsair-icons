"use client";
// Generated from icons/motion/badge-dollar-sign.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeDollarSign as BadgeDollarSignStatic } from "@/registry/default/components/icons/badge-dollar-sign";

export const BadgeDollarSign = /* @__PURE__ */ createAnimatedIcon(BadgeDollarSignStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [4.5, 6],
      run: [
        [0],
        [0.14, 0, 0, -5],
        [0.28, 0, 0, 2],
        [0.42, 0, 0, -8],
        [0.56, 0, 0, 3],
        [0.74, 0, 0, -11, 0.9],
        [0.89, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, -0.3],
        [0.28],
        [0.42, 0, -0.6],
        [0.56, 0.3],
        [0.74, -0.7, -0.9],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BadgeDollarSign as BadgeDollarSignIcon };
