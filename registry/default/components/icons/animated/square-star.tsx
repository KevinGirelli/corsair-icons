"use client";
// Generated from icons/motion/square-star.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareStar as SquareStarStatic } from "@/registry/default/components/icons/square-star";

export const SquareStar = /* @__PURE__ */ createAnimatedIcon(SquareStarStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 18, 0.95],
        [0.3],
        [0.45, 0, 0, -18, 0.95],
        [0.59],
        [0.77, 0, 0, 36, 0.98],
        [0.9, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -4],
        [0.3],
        [0.45, 0, 0, 5],
        [0.59, 0, 0.4],
        [0.77, 0, -1.3],
        [0.9, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareStar as SquareStarIcon };
