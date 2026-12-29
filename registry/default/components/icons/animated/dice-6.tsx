"use client";
// Generated from icons/motion/dice-6.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dice6 as Dice6Static } from "@/registry/default/components/icons/dice-6";

export const Dice6 = /* @__PURE__ */ createAnimatedIcon(Dice6Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 14, 0.95],
        [0.21, 0, 0, -3],
        [0.33, 0, 0, 15, 0.95],
        [0.45, 0, 0, -3],
        [0.63, 0, 0, 17, 0.93],
        [0.8, 0, 0, -5, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0.9, -0.8],
        [0.21, 0, 0.3],
        [0.33, -0.9, -0.8],
        [0.45, 0, 0.3],
        [0.63, 0, -1.5],
        [0.8, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Dice6 as Dice6Icon };
