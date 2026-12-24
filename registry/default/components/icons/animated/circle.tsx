"use client";
// Generated from icons/motion/circle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Circle as CircleStatic } from "@/registry/default/components/icons/circle";

export const Circle = /* @__PURE__ */ createAnimatedIcon(CircleStatic, {
  archetype: "custom",
  duration: 300,
  easing: "ease-out",
  cycle: 900,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(0.85)", opacity: 1, offset: 0.35 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1.05)", opacity: 1, offset: 0.7 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Circle as CircleIcon };
