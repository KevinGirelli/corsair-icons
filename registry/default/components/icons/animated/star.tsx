"use client";
// Generated from icons/motion/star.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Star as StarStatic } from "@/registry/default/components/icons/star";

export const Star = /* @__PURE__ */ createAnimatedIcon(StarStatic, {
  archetype: "custom",
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      origin: [12, 12.6],
      run: [
        { transform: "translate(0%, 0%) rotate(-72deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(-36deg) scale(1.12)", opacity: 1, offset: 0.5 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Star as StarIcon };
