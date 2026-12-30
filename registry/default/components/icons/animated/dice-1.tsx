"use client";
// Generated from icons/motion/dice-1.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dice1 as Dice1Static } from "@/registry/default/components/icons/dice-1";

export const Dice1 = /* @__PURE__ */ createAnimatedIcon(Dice1Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -10],
        [0.24, 0, 0, 9],
        [0.36, 0, 0, -13],
        [0.48, 0, 0, 12],
        [0.7, 0, 0, 22],
        [0.86, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.15],
        [0.48, 0, 0, 0, 1.18],
        [0.7, 0, 0, 0, 0.8],
        [0.86, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Dice1 as Dice1Icon };
