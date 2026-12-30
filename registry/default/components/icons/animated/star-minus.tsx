"use client";
// Generated from icons/motion/star-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StarMinus as StarMinusStatic } from "@/registry/default/components/icons/star-minus";

export const StarMinus = /* @__PURE__ */ createAnimatedIcon(StarMinusStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [18, 18],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.75, 1],
        [0.3, 0, 0, 0, 1.03, 1],
        [0.46],
        [0.66, 0, 0, 0, 0.72, 1],
        [0.84, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [10, 12],
      run: [
        [0],
        [0.15, 0, 0, 5, 0.96],
        [0.32, 0, 0, -1],
        [0.46],
        [0.68, 0, 0, 7, 0.92],
        [0.86, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { StarMinus as StarMinusIcon };
