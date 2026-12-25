"use client";
// Generated from icons/motion/diamond-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DiamondMinus as DiamondMinusStatic } from "@/registry/default/components/icons/diamond-minus";

export const DiamondMinus = /* @__PURE__ */ createAnimatedIcon(DiamondMinusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.16, 0, 0, -7],
        [0.36, 0, 0, 8],
        [0.54, 0, 0, -6],
        [0.72, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.16, -1.219, 0.075, 14],
        [0.36, 1.392, 0.097, -16],
        [0.54, -1.045, 0.055, 12],
        [0.72, 0.523, 0.014, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { DiamondMinus as DiamondMinusIcon };
