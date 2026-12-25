"use client";
// Generated from icons/motion/rotate-cw-fading-clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RotateCwFadingClock as RotateCwFadingClockStatic } from "@/registry/default/components/icons/rotate-cw-fading-clock";

export const RotateCwFadingClock = /* @__PURE__ */ createAnimatedIcon(RotateCwFadingClockStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [8],
      origin: [12, 12],
      run: [
        [0],
        [0.1056, 0, 0, 0, 1.24],
        [0.2016, 0, 0, 0, 0.96],
        [0.3072, 0, 0, 0, 1.24],
        [0.4032, 0, 0, 0, 0.97],
        [0.48],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [7],
      origin: [12, 12],
      run: [
        [0],
        [0.06],
        [0.1656, 0, 0, 0, 1.24],
        [0.2616, 0, 0, 0, 0.96],
        [0.3672, 0, 0, 0, 1.24],
        [0.4632, 0, 0, 0, 0.97],
        [0.54],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [6],
      origin: [12, 12],
      run: [
        [0],
        [0.12],
        [0.2256, 0, 0, 0, 1.24],
        [0.3216, 0, 0, 0, 0.96],
        [0.4272, 0, 0, 0, 1.24],
        [0.5232, 0, 0, 0, 0.97],
        [0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.46],
        [0.54, 0, 0, -7],
        [0.7, 0, 0, 20],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [5],
      origin: [12, 12],
      run: [
        [0],
        [0.5, 0, 0, -20],
        [0.68, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { RotateCwFadingClock as RotateCwFadingClockIcon };
