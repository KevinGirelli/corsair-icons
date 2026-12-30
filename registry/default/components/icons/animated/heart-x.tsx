"use client";
// Generated from icons/motion/heart-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HeartX as HeartXStatic } from "@/registry/default/components/icons/heart-x";

export const HeartX = /* @__PURE__ */ createAnimatedIcon(HeartXStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [18, 15],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.85],
        [0.31],
        [0.47, 0, 0, 0, 0.82],
        [0.62, 0, 0, 0, 1.04],
        [0.79, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [18, 15],
      run: [
        [0],
        [0.16],
        [0.31, 0, 0, 0, 0.85],
        [0.47, 0, 0, 0, 0.82],
        [0.62, 0, 0, 0, 0.82],
        [0.79, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [18, 15],
      run: [
        [0],
        [0.16, 0, 0, -3],
        [0.31, 0, 0, 1],
        [0.47, 0, 0, -6.2],
        [0.62, 0, 0, 0, 1.03],
        [0.79, 0, 0, 3, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { HeartX as HeartXIcon };
