"use client";
// Generated from icons/motion/clock-7.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock7 as Clock7Static } from "@/registry/default/components/icons/clock-7";

export const Clock7 = /* @__PURE__ */ createAnimatedIcon(Clock7Static, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, -1.4, -7],
        [0.2, 0, 0, -5],
        [0.32, 0, -1.4, 7],
        [0.42, 0, 0, 5],
        [0.54, 0, -1.4, -7],
        [0.66, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 36],
        [0.2, 0, 0, 24],
        [0.32, 0, 0, 44],
        [0.42, 0, 0, 30],
        [0.54, 0, 0, 52],
        [0.68, 0, 0, 52],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Clock7 as Clock7Icon };
