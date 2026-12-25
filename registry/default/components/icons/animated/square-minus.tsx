"use client";
// Generated from icons/motion/square-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareMinus as SquareMinusStatic } from "@/registry/default/components/icons/square-minus";

export const SquareMinus = /* @__PURE__ */ createAnimatedIcon(SquareMinusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.03, 0.86],
        [0.32],
        [0.5, 0, 0, 0, 1.05, 0.86],
        [0.6, 0, 0, 0, 1.05, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.22, 1],
        [0.34, 0, 0, 0, 0.95, 1],
        [0.52, 0, 0, 0, 1.35, 1],
        [0.62, 0, 0, 0, 1.33, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { SquareMinus as SquareMinusIcon };
