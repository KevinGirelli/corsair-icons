"use client";
// Generated from icons/motion/star-half.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StarHalf as StarHalfStatic } from "@/registry/default/components/icons/star-half";

export const StarHalf = /* @__PURE__ */ createAnimatedIcon(StarHalfStatic, {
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
        [0.14, 0, 0, 0, 1.08, 1.02],
        [0.29, 0, 0, 0, 0.85, 0.97],
        [0.45, 0, 0, 0, 1.1, 1.03],
        [0.6, 0, 0, 0, 0.8, 0.95],
        [0.8, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 4],
        [0.29, 0, 0, -3],
        [0.45, 0, 0, 6],
        [0.6, 0, 0, -5],
        [0.8, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { StarHalf as StarHalfIcon };
