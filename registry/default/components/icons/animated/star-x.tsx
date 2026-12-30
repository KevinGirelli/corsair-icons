"use client";
// Generated from icons/motion/star-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StarX as StarXStatic } from "@/registry/default/components/icons/star-x";

export const StarX = /* @__PURE__ */ createAnimatedIcon(StarXStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [18, 18],
      run: [
        [0],
        [0.15, 0, 0, -8, 0.84],
        [0.28, 0, 0, 2, 1.04],
        [0.43, 0, 0, -11, 0.78],
        [0.57, 0, 0, 3, 0.97],
        [0.76, 0, 0, 0, 0.8],
        [0.89, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [18, 18],
      run: [
        [0],
        [0.15, 0, 0, 1.5],
        [0.28, 0, 0, -3],
        [0.43, 0, 0, 2],
        [0.57, 0, 0, -6.3, 0.99],
        [0.76, 0, 0, 2, 0.97],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { StarX as StarXIcon };
