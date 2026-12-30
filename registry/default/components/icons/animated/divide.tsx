"use client";
// Generated from icons/motion/divide.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Divide as DivideStatic } from "@/registry/default/components/icons/divide";

export const Divide = /* @__PURE__ */ createAnimatedIcon(DivideStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 6],
      run: [
        [0],
        [0.14, 0, 1.3],
        [0.28, 0, -0.6],
        [0.42],
        [0.56],
        [0.74, 0, -1.5],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [12, 18],
      run: [
        [0],
        [0.28],
        [0.42, 0, -1.3],
        [0.56, 0, 0.6],
        [0.74, 0, 1.5],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.8, 1],
        [0.28, 0, 0, 0, 1.05, 1],
        [0.42, 0, 0, 0, 0.8, 1],
        [0.56, 0, 0, 0, 1.05, 1],
        [0.74, 0, 0, 9, 0.88, 1],
        [0.89, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Divide as DivideIcon };
