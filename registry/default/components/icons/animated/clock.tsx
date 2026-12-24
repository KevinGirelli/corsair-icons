"use client";
// Generated from icons/motion/clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock as ClockStatic } from "@/registry/default/components/icons/clock";

export const Clock = /* @__PURE__ */ createAnimatedIcon(ClockStatic, {
  archetype: "custom",
  duration: 600,
  easing: "ease-in-out",
  cycle: 1800,
  tracks: [
    {
      parts: [1],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(360deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Clock as ClockIcon };
