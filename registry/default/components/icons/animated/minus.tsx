"use client";
// Generated from icons/motion/minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Minus as MinusStatic } from "@/registry/default/components/icons/minus";

export const Minus = /* @__PURE__ */ createAnimatedIcon(MinusStatic, {
  archetype: "custom",
  duration: 250,
  easing: "ease-out",
  cycle: 800,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(0.7, 1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Minus as MinusIcon };
