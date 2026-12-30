"use client";
// Generated from icons/motion/tally-3.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tally3 as Tally3Static } from "@/registry/default/components/icons/tally-3";

export const Tally3 = /* @__PURE__ */ createAnimatedIcon(Tally3Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [4, 20],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.12],
        [0.27],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
    {
      parts: [1],
      origin: [9, 20],
      run: [
        [0],
        [0.13],
        [0.27, 0, 0, 0, 1, 1.12],
        [0.41],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [14, 20],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.85],
        [0.27, 0, 0, 0, 1, 0.8],
        [0.41, 0, 0, 0, 1, 0.88],
        [0.54, 0, 0, 0, 1, 0.95],
        [0.72, 0, 0, 7, 1, 1.14],
        [0.88, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [9, 20],
      run: [
        [0],
        [0.41],
        [0.54, 0, 0, 3],
        [0.72, 0, 0, -6.5],
        [0.88, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { Tally3 as Tally3Icon };
