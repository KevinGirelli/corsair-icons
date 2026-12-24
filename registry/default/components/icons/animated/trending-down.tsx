"use client";
// Generated from icons/motion/trending-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrendingDown as TrendingDownStatic } from "@/registry/default/components/icons/trending-down";

export const TrendingDown = /* @__PURE__ */ createAnimatedIcon(TrendingDownStatic, {
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      run: [
        [0],
        [0.45, 1.5, 1.5],
        [0.75, -0.3, -0.3],
        [1],
      ],
    },
  ],
});
export { TrendingDown as TrendingDownIcon };
