"use client";
// Generated from icons/motion/circle-divide.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleDivide as CircleDivideStatic } from "@/registry/default/components/icons/circle-divide";

export const CircleDivide = /* @__PURE__ */ createAnimatedIcon(CircleDivideStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 16],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.15],
        [0.27, 0, 0, 0, 0.8],
        [0.41, 0, 0, 0, 1.15],
        [0.55, 0, 0, 0, 0.75],
        [0.74, 0, -0.4, 0, 1.2],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [3],
      origin: [12, 8],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.8],
        [0.27, 0, 0, 0, 1.15],
        [0.41, 0, 0, 0, 0.75],
        [0.55, 0, 0, 0, 1.15],
        [0.74, 0, 0.4, 0, 1.2],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.41],
        [0.55, 0, 0, 0, 0.92, 1],
        [0.74, 0, 0, 0, 0.76, 1],
        [0.9, 0, 0, 0, 1.04, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -4],
        [0.27, 0, 0, 4],
        [0.41, 0, 0, -6],
        [0.55, 0, 0, 6],
        [0.74, 0, -0.9, -2],
        [0.9, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { CircleDivide as CircleDivideIcon };
