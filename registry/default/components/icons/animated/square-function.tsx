"use client";
// Generated from icons/motion/square-function.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareFunction as SquareFunctionStatic } from "@/registry/default/components/icons/square-function";

export const SquareFunction = /* @__PURE__ */ createAnimatedIcon(SquareFunctionStatic, {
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
        [0.18, 0, 0, -6],
        [0.74, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 1.8, -0.2, -6],
        [0.36, -1.7, 0.2, -6],
        [0.54, 1.8, -0.2, -6],
        [0.74, -1.2, 0.1, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [11.5, 12],
      run: [
        [0],
        [0.18, 0, 0, -6],
        [0.27, 0, 0, -11],
        [0.36, 0, 0, -3],
        [0.45, 0, 0, -11],
        [0.54, 0, 0, -3],
        [0.74, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { SquareFunction as SquareFunctionIcon };
