"use client";
// Generated from icons/motion/arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUp as ArrowUpStatic } from "@/registry/default/components/icons/arrow-up";

export const ArrowUp = /* @__PURE__ */ createAnimatedIcon(ArrowUpStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [1],
      origin: [12, 19],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1, 1.1429)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, 0px) rotate(0deg) scale(1, 1.1429)", opacity: 1 },
    },
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, -2px) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, -2px) rotate(0deg) scale(1)", opacity: 1 },
    },
  ],
});
export { ArrowUp as ArrowUpIcon };
