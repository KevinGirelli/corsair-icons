"use client";
// Generated from icons/motion/square-stack.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareStack as SquareStackStatic } from "@/registry/default/components/icons/square-stack";

export const SquareStack = /* @__PURE__ */ createAnimatedIcon(SquareStackStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [6, 6],
      run: [
        [0],
        [0.14, -0.7, -0.7],
        [0.28],
        [0.42, -1, -1],
        [0.56, -0.2, -0.2],
        [0.74, -1.3, -1.3],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [18, 18],
      run: [
        [0],
        [0.14],
        [0.28, 0.7, 0.7],
        [0.42],
        [0.56, 1, 1],
        [0.74, 1.2, 1.2, 0, 0.95],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 2],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 4],
        [0.56, 0, 0, -5],
        [0.74, 0, 0, 7],
        [0.9, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareStack as SquareStackIcon };
