"use client";
// Generated from icons/motion/heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heart as HeartStatic } from "@/registry/default/components/icons/heart";

export const Heart = /* @__PURE__ */ createAnimatedIcon(HeartStatic, {
  archetype: "custom",
  duration: 600,
  easing: "ease-in-out",
  cycle: 1800,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1.12)", opacity: 1, offset: 0.2 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(0.98)", opacity: 1, offset: 0.4 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1.08)", opacity: 1, offset: 0.6 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Heart as HeartIcon };
