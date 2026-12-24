"use client";
// Generated from icons/motion/arrow-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowRight as ArrowRightStatic } from "@/registry/default/components/icons/arrow-right";

export const ArrowRight = /* @__PURE__ */ createAnimatedIcon(ArrowRightStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [0],
      origin: [5, 12],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1.1429, 1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, 0px) rotate(0deg) scale(1.1429, 1)", opacity: 1 },
    },
    {
      parts: [1],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(2px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(2px, 0px) rotate(0deg) scale(1)", opacity: 1 },
    },
  ],
});
export { ArrowRight as ArrowRightIcon };
