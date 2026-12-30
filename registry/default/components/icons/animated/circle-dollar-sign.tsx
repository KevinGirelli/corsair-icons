"use client";
// Generated from icons/motion/circle-dollar-sign.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleDollarSign as CircleDollarSignStatic } from "@/registry/default/components/icons/circle-dollar-sign";

export const CircleDollarSign = /* @__PURE__ */ createAnimatedIcon(CircleDollarSignStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.03, 0.93],
        [0.27, 0, 0, 0, 0.94, 0.79],
        [0.4, 0, 0, 0, 1, 1.03],
        [0.53, 0, 0, 0, 0.94, 0.79],
        [0.69, 0, 0, 0, 1, 1.04],
        [0.84, 0, 0, 0, 1.04, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 1],
        [0.27, 0, -1.2],
        [0.4, 0, -1.8],
        [0.53, 0, -1.5],
        [0.69, 0, -0.3, -5],
        [0.84, 0, 0.6, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { CircleDollarSign as CircleDollarSignIcon };
