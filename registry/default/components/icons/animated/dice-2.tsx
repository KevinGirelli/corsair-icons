"use client";
// Generated from icons/motion/dice-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dice2 as Dice2Static } from "@/registry/default/components/icons/dice-2";

export const Dice2 = /* @__PURE__ */ createAnimatedIcon(Dice2Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 8],
        [0.31, 0, 0, -6],
        [0.47, 0, 0, 10],
        [0.64, 0, 0, 9],
        [0.82, 0, 0, -12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, -1],
        [0.31, 0, 0.4],
        [0.47, 0, -1.2],
        [0.64, 0, -1.1],
        [0.82, -0.8, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Dice2 as Dice2Icon };
