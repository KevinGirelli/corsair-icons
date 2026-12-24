"use client";
// Generated from icons/motion/star.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Star as StarStatic } from "@/registry/default/components/icons/star";

export const Star = /* @__PURE__ */ createAnimatedIcon(StarStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      origin: [12, 12.6],
      run: [
        [0, 0, 0, -72],
        [0.22, 0, 0, -88, 0.84],
        [0.5, 0, 0, 6, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { Star as StarIcon };
