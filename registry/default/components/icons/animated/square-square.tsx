"use client";
// Generated from icons/motion/square-square.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareSquare as SquareSquareStatic } from "@/registry/default/components/icons/square-square";

export const SquareSquare = /* @__PURE__ */ createAnimatedIcon(SquareSquareStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.08],
        [0.27, 0, 0, 0, 0.85],
        [0.41, 0, 0, 5, 1.08],
        [0.55, 0, 0, -5, 0.8],
        [0.73, 0, 0, 12, 1.12],
        [0.89, 0, 0, -2, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.02],
        [0.27, 0, 0, 0, 0.97],
        [0.41, 0, 0, 0, 1.03],
        [0.55, 0, 0, 0, 0.95],
        [0.73, 0, 0, -9, 1.05],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.27, 0, 0.3],
        [0.41],
        [0.55, 0, 0.4],
        [0.73, 0, -1],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { SquareSquare as SquareSquareIcon };
