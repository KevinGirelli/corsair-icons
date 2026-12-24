"use client";
// Generated from icons/motion/chevron-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronUp as ChevronUpStatic } from "@/registry/default/components/icons/chevron-up";

export const ChevronUp = /* @__PURE__ */ createAnimatedIcon(ChevronUpStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, -8.3333%) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0%, 2.0833%) rotate(0deg) scale(1)", opacity: 1, offset: 0.7 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0%, 0%) rotate(180deg) scale(1)", opacity: 1 },
    },
  ],
});
export { ChevronUp as ChevronUpIcon };
