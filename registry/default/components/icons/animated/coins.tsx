"use client";
// Generated from icons/motion/coins.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Coins as CoinsStatic } from "@/registry/default/components/icons/coins";

export const Coins = /* @__PURE__ */ createAnimatedIcon(CoinsStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [16, 8],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.79, 0.93],
        [0.28, 0, 0, 0, 1.04, 1],
        [0.42, 0.4, -0.4],
        [0.64, 0, -1.1, 0, 0.74, 0.88],
        [0.78, 0, 0, 0, 1.03, 0.97],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2],
      origin: [8, 16],
      run: [
        [0],
        [0.2],
        [0.35, -0.7, 0.7],
        [0.5, -0.4, 0.4],
        [0.64, -0.8, 0.8],
        [0.78, -0.1, 0.1],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, -0.5],
        [0.28, 0, 0.2],
        [0.64, 0, -1],
        [0.78, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Coins as CoinsIcon };
