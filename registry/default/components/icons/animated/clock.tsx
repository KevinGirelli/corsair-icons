"use client";
// Generated from icons/motion/clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock as ClockStatic } from "@/registry/default/components/icons/clock";

export const Clock = /* @__PURE__ */ createAnimatedIcon(ClockStatic, {
  duration: 600,
  easing: "ease-in-out",
  cycle: 1800,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [1, 0, 0, 360],
      ],
    },
  ],
  still: ["filled"],
});
export { Clock as ClockIcon };
