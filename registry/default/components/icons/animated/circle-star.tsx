"use client";
// Generated from icons/motion/circle-star.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleStar as CircleStarStatic } from "@/registry/default/components/icons/circle-star";

export const CircleStar = /* @__PURE__ */ createAnimatedIcon(CircleStarStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.8, 0.95],
        [0.27, 0, 0, 0, 1.03, 1],
        [0.41, 0, 0, 0, 0.78, 0.93],
        [0.54, 0, 0, 0, 1.03, 1],
        [0.72, 0, 0, 0, 0.95, 1.04],
        [0.88, 0, 0, 0, 1.03, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.41],
        [0.54, 0, 0.6],
        [0.72, 0, -2],
        [0.88, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { CircleStar as CircleStarIcon };
