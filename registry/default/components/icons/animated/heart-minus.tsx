"use client";
// Generated from icons/motion/heart-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HeartMinus as HeartMinusStatic } from "@/registry/default/components/icons/heart-minus";

export const HeartMinus = /* @__PURE__ */ createAnimatedIcon(HeartMinusStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [18, 15],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.82, 1],
        [0.29, 0, 0, 0, 1.03, 1],
        [0.44, 0, 0, 0, 0.8, 1],
        [0.6, 0, 0, 0, 0.8, 1],
        [0.78, 0, 0, 0, 1.04, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [11, 15],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.04],
        [0.29, 0, 0, 0, 0.97],
        [0.44, 0, 0, 0, 0.91],
        [0.6, 0, 0, 0, 0.92],
        [0.78, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { HeartMinus as HeartMinusIcon };
