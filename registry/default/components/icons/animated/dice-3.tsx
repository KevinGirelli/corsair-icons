"use client";
// Generated from icons/motion/dice-3.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dice3 as Dice3Static } from "@/registry/default/components/icons/dice-3";

export const Dice3 = /* @__PURE__ */ createAnimatedIcon(Dice3Static, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [16, 8],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.2],
        [0.24],
        [0.6, 0, 0, 0, 0.85],
        [0.74, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.2],
        [0.32, 0, 0, 0, 1.2],
        [0.45],
        [0.66, 0, 0, 0, 0.85],
        [0.8, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [8, 16],
      run: [
        [0],
        [0.4],
        [0.52, 0, 0, 0, 1.2],
        [0.62],
        [0.72, 0, 0, 0, 0.85],
        [0.86, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, -0.4],
        [0.32, 0, -0.6],
        [0.52, 0, -0.8],
        [0.64, 0, 0.4],
        [0.78, 0, -1.5, 4],
        [0.9, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Dice3 as Dice3Icon };
