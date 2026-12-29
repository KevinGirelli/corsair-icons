"use client";
// Generated from icons/motion/rat.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rat as RatStatic } from "@/registry/default/components/icons/rat";

export const Rat = /* @__PURE__ */ createAnimatedIcon(RatStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [6, 18],
      run: [
        [0],
        [0.11, 0, 0, -2.5],
        [0.22],
        [0.34, 0, 0, -4.5],
        [0.47, 0, 0, -1],
        [0.6, 0, -0.3, -6],
        [0.78, 0, 0.3, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [16, 9],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.1],
        [0.22],
        [0.47],
        [0.6, 0, 0, 0, 1.12],
        [0.78, 0, 0, 0, 1, 1, 0.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [16, 18],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.97, 1],
        [0.34, 0, 0, 0, 0.93, 1],
        [0.47, 0, 0, 0, 1.02, 1],
        [0.6, 0, 0, 0, 0.88, 1],
        [0.78, 0, 0, 0, 1.02, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Rat as RatIcon };
