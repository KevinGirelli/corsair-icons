"use client";
// Generated from icons/motion/pound-sterling.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PoundSterling as PoundSterlingStatic } from "@/registry/default/components/icons/pound-sterling";

export const PoundSterling = /* @__PURE__ */ createAnimatedIcon(PoundSterlingStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 7],
      run: [
        [0],
        [0.14, 0, 0, -9],
        [0.28, 0, 0, 2],
        [0.42, 0, 0, -12],
        [0.56, 0, 0, 2],
        [0.73, 0, 0, -6],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [10, 13],
      run: [
        [0],
        [0.14, 0.8],
        [0.28],
        [0.42, 1],
        [0.56],
        [0.73, -1],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0.8, 0, 1],
        [0.28, 0.3],
        [0.42, 1.2, 0, 2],
        [0.56, 0.5],
        [0.73, -1, 0, -5, 1, 1.02],
        [0.89, -0.1, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { PoundSterling as PoundSterlingIcon };
