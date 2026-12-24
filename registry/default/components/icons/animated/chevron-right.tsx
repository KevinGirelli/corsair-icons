"use client";
// Generated from icons/motion/chevron-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronRight as ChevronRightStatic } from "@/registry/default/components/icons/chevron-right";

export const ChevronRight = /* @__PURE__ */ createAnimatedIcon(ChevronRightStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(8.3333%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(-2.0833%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0.7 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(8.3333%, 0%) rotate(0deg) scale(1)", opacity: 1 },
    },
  ],
});
export { ChevronRight as ChevronRightIcon };
