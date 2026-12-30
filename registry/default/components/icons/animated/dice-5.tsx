"use client";
// Generated from icons/motion/dice-5.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dice5 as Dice5Static } from "@/registry/default/components/icons/dice-5";

export const Dice5 = /* @__PURE__ */ createAnimatedIcon(Dice5Static, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 20],
        [0.26],
        [0.4, 0, 0, -24],
        [0.53],
        [0.71, 0, 0, 40, 0.92],
        [0.87, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.85],
        [0.26, 0, 0, 0, 1.2],
        [0.4, 0, 0, 0, 0.82],
        [0.53, 0, 0, 0, 1.2],
        [0.71, 0, 0, 0, 0.75],
        [0.87, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Dice5 as Dice5Icon };
