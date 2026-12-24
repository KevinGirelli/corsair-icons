"use client";
// Generated from icons/motion/badge-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeCheck as BadgeCheckStatic } from "@/registry/default/components/icons/badge-check";

export const BadgeCheck = /* @__PURE__ */ createAnimatedIcon(BadgeCheckStatic, {
  archetype: "custom",
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(-45deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.6 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1.12)", opacity: 1, offset: 0.8 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { BadgeCheck as BadgeCheckIcon };
