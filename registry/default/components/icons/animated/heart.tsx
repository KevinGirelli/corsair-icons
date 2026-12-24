"use client";
// Generated from icons/motion/heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heart as HeartStatic } from "@/registry/default/components/icons/heart";

export const Heart = /* @__PURE__ */ createAnimatedIcon(HeartStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1.15)", opacity: 1, offset: 0.4 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Heart as HeartIcon };
