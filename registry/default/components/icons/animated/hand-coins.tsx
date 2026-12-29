"use client";
// Generated from icons/motion/hand-coins.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HandCoins as HandCoinsStatic } from "@/registry/default/components/icons/hand-coins";

export const HandCoins = /* @__PURE__ */ createAnimatedIcon(HandCoinsStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      run: [
        [0],
        [0.18, 1.6, -1],
        [0.3, -1.2, 0.7],
        [0.5, 1.6, -1],
        [0.62, -1.2, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [6, 5],
      run: [
        [0],
        [0.12],
        [0.24, -1, -1, 0, 0.9],
        [0.36, 0, -0.3],
        [0.54, -1.4, -1.4, 0, 0.86],
        [0.7, -1.4, -1.4, 0, 0.86],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { HandCoins as HandCoinsIcon };
