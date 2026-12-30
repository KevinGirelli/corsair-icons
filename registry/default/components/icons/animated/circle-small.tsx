"use client";
// Generated from icons/motion/circle-small.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleSmall as CircleSmallStatic } from "@/registry/default/components/icons/circle-small";

export const CircleSmall = /* @__PURE__ */ createAnimatedIcon(CircleSmallStatic, {
  duration: 575,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1725,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.25, 0, 0, 0, 1.06, 0.95],
        [0.38],
        [0.5, 0, 0, 0, 1.1, 0.93],
        [0.67, 0, 0, 0, 1.24, 1.04],
        [0.84, 0, 0, 0, 0.97, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, -1],
        [0.25, 1],
        [0.38, -1.2],
        [0.5, 0, 1.2],
        [0.67, 0, -3.4],
        [0.84, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { CircleSmall as CircleSmallIcon };
