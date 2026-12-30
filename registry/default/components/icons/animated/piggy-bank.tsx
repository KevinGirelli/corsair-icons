"use client";
// Generated from icons/motion/piggy-bank.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PiggyBank as PiggyBankStatic } from "@/registry/default/components/icons/piggy-bank";

export const PiggyBank = /* @__PURE__ */ createAnimatedIcon(PiggyBankStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [5, 11],
      run: [
        [0],
        [0.14, 0, 0, -12],
        [0.24, 0, 0, 12],
        [0.35, 0, 0, -13],
        [0.46, 0, 0, 14],
        [0.78, 0, 0, -13],
        [0.9, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [16, 10],
      run: [
        [0],
        [0.46],
        [0.56, 0, 0, 0, 1.15],
        [0.64, 0, 0, 0, 0.7, 0.45],
        [0.72, 0, 0, 0, 1.15],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, -0.4, 0, 1.02, 0.95],
        [0.24, 0, 0.2],
        [0.36, 0, -0.6, 0, 1.03, 0.93],
        [0.56, 0, -0.4, -3],
        [0.78, 0, -1, 4],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { PiggyBank as PiggyBankIcon };
