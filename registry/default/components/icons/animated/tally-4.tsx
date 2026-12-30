"use client";
// Generated from icons/motion/tally-4.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tally4 as Tally4Static } from "@/registry/default/components/icons/tally-4";

export const Tally4 = /* @__PURE__ */ createAnimatedIcon(Tally4Static, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [4, 20],
      run: [
        [0],
        [0.12, 0, -1.6],
        [0.24, 0, 0.3],
        [0.36],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [9, 20],
      run: [
        [0],
        [0.12],
        [0.24, 0, -1.6],
        [0.36, 0, 0.3],
        [0.48],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [14, 20],
      run: [
        [0],
        [0.24],
        [0.36, 0, -1.6],
        [0.48, 0, 0.3],
        [0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [3],
      origin: [19, 20],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.94],
        [0.36],
        [0.48, 0, -1, -4],
        [0.6, 0, 0.4, 0, 1, 0.9],
        [0.74, 0, -1.8],
        [0.88, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Tally4 as Tally4Icon };
