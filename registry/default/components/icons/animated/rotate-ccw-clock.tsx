"use client";
// Generated from icons/motion/rotate-ccw-clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RotateCcwClock as RotateCcwClockStatic } from "@/registry/default/components/icons/rotate-ccw-clock";

export const RotateCcwClock = /* @__PURE__ */ createAnimatedIcon(RotateCcwClockStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 19],
        [0.22, 0, 0, 19],
        [0.3, 0, 0, 38],
        [0.44, 0, 0, 38],
        [0.6, 0, 0, -28],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.28],
        [0.42, 0, 0, 9],
        [0.6, 0, 0, -24],
        [1],
      ],
      easing: ["linear", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { RotateCcwClock as RotateCcwClockIcon };
