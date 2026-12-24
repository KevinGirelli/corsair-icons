"use client";
// Generated from icons/motion/arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDown as ArrowDownStatic } from "@/registry/default/components/icons/arrow-down";

export const ArrowDown = /* @__PURE__ */ createAnimatedIcon(ArrowDownStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      parts: [0],
      origin: [12, 5],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1, 1.1429)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, 0px) rotate(0deg) scale(1, 1.1429)", opacity: 1 },
    },
    {
      parts: [1],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 2px) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, 2px) rotate(0deg) scale(1)", opacity: 1 },
    },
  ],
});
export { ArrowDown as ArrowDownIcon };
