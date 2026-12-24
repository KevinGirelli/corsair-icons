"use client";
// Generated from icons/motion/trending-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrendingUp as TrendingUpStatic } from "@/registry/default/components/icons/trending-up";

export const TrendingUp = /* @__PURE__ */ createAnimatedIcon(TrendingUpStatic, {
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      run: [
        [0],
        [0.45, 1.5, -1.5],
        [0.75, -0.3, 0.3],
        [1],
      ],
    },
  ],
});
export { TrendingUp as TrendingUpIcon };
