"use client";
// Generated from icons/motion/dice-4.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dice4 as Dice4Static } from "@/registry/default/components/icons/dice-4";

export const Dice4 = /* @__PURE__ */ createAnimatedIcon(Dice4Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4],
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.05, 0.92],
        [0.25, 0, 0, 0, 0.97, 1.05],
        [0.4, 0, 0, 0, 1.07, 0.88],
        [0.54, 0, 0, 0, 0.96, 1.06],
        [0.78, 0, 0, 4],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0.6],
        [0.25, 0, -1.5],
        [0.4, 0, 0.8],
        [0.54, 0, -1.6],
        [0.66, 0, 0.2],
        [0.8, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Dice4 as Dice4Icon };
