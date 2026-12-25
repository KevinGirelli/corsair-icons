"use client";
// Generated from icons/motion/square-scissors.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareScissors as SquareScissorsStatic } from "@/registry/default/components/icons/square-scissors";

export const SquareScissors = /* @__PURE__ */ createAnimatedIcon(SquareScissorsStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, -6],
        [0.19, 0, 0, 9],
        [0.28, 0, 0, -6],
        [0.37, 0, 0, 9],
        [0.56, -0.7, 0, -12],
        [0.68, 0.1, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 2, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 6],
        [0.19, 0, 0, -9],
        [0.28, 0, 0, 6],
        [0.37, 0, 0, -9],
        [0.56, -0.7, 0, 12],
        [0.68, 0.1, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [5],
      origin: [12, 12],
      run: [
        [0],
        [0.37],
        [0.56, 0, 0, 0, 1.08],
        [0.7, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["linear", "", "", 0.5],
    },
  ],
});
export { SquareScissors as SquareScissorsIcon };
