"use client";
// Generated from icons/motion/star.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Star as StarStatic } from "@/registry/default/components/icons/star";

export const Star = /* @__PURE__ */ createAnimatedIcon(StarStatic, {
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      origin: [12, 12.6],
      run: [
        [0, 0, 0, -72],
        [0.5, 0, 0, -36, 1.12],
        [1],
      ],
    },
  ],
});
export { Star as StarIcon };
