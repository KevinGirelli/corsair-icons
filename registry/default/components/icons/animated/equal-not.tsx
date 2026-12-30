"use client";
// Generated from icons/motion/equal-not.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EqualNot as EqualNotStatic } from "@/registry/default/components/icons/equal-not";

export const EqualNot = /* @__PURE__ */ createAnimatedIcon(EqualNotStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 9],
      run: [
        [0],
        [0.13, -1.3],
        [0.27],
        [0.41, 1],
        [0.55, -0.8],
        [0.73],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.13],
        [0.27, 1.3],
        [0.41, 1],
        [0.55, 0.8],
        [0.73],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 8],
        [0.27, 0, 0, -8],
        [0.41, 0, 0, 12],
        [0.55, 0, 0, -5, 0.86],
        [0.73, 0, 0, -14, 1.1],
        [0.89, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { EqualNot as EqualNotIcon };
