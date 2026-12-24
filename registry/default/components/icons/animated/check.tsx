"use client";
// Generated from icons/motion/check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Check as CheckStatic } from "@/registry/default/components/icons/check";

export const Check = /* @__PURE__ */ createAnimatedIcon(CheckStatic, {
  archetype: "custom",
  duration: 400,
  easing: "ease-out",
  cycle: 1200,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(-10deg) scale(0.7)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1.08)", opacity: 1, offset: 0.6 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Check as CheckIcon };
