"use client";
// Generated from icons/motion/candy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Candy as CandyStatic } from "@/registry/default/components/icons/candy";

export const Candy = /* @__PURE__ */ createAnimatedIcon(CandyStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [16.5, 7.5],
      run: [
        [0],
        [0.11, 0, 0, -12],
        [0.21, 0, 0, 7],
        [0.31],
        [0.62, 0, 0, -13],
        [0.77, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [7.5, 16.5],
      run: [
        [0],
        [0.21],
        [0.31],
        [0.42, 0, 0, -12],
        [0.52, 0, 0, 7],
        [0.62, 0, 0, -13],
        [0.77, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.31, 0, 0, 0, 1, 0.97],
        [0.42, 0, 0, 0, 1, 0.95],
        [0.62, 0, 0, 0, 1, 0.9],
        [0.77],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 2],
        [0.21, 0, 0, -1],
        [0.42, 0, 0, -3],
        [0.52, 0, 0, 1.5],
        [0.62, 0, 0, 0, 0.95],
        [0.77, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Candy as CandyIcon };
