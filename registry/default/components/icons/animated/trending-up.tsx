"use client";
// Generated from icons/motion/trending-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrendingUp as TrendingUpStatic } from "@/registry/default/components/icons/trending-up";

export const TrendingUp = /* @__PURE__ */ createAnimatedIcon(TrendingUpStatic, {
  archetype: "custom",
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(6.25%, -6.25%) rotate(0deg) scale(1)", opacity: 1, offset: 0.45 },
        { transform: "translate(-1.25%, 1.25%) rotate(0deg) scale(1)", opacity: 1, offset: 0.75 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { TrendingUp as TrendingUpIcon };
