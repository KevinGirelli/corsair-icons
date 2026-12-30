"use client";
// Generated from icons/motion/square-divide.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDivide as SquareDivideStatic } from "@/registry/default/components/icons/square-divide";

export const SquareDivide = /* @__PURE__ */ createAnimatedIcon(SquareDivideStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 8],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.2],
        [0.28, 0, -0.4, 0, 0.85],
        [0.42, 0, 0, 0, 1.22],
        [0.56, 0, -0.4, 0, 0.8],
        [0.72],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [12, 16],
      run: [
        [0],
        [0.14],
        [0.28, 0, -0.4, 0, 0.85],
        [0.42],
        [0.56, 0, -0.4, 0, 0.8],
        [0.72, 0, 0, 0, 1.22],
        [0.88, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.28, 0, 0, -3, 0.9, 1],
        [0.42],
        [0.56, 0, 0, 2, 0.84, 1],
        [0.72],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.28, 0, -0.4, 1],
        [0.42],
        [0.56, 0, -1, -3],
        [0.72, 0, 0.2],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { SquareDivide as SquareDivideIcon };
