"use client";
// Generated from icons/motion/banknote-arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BanknoteArrowUp as BanknoteArrowUpStatic } from "@/registry/default/components/icons/banknote-arrow-up";

export const BanknoteArrowUp = /* @__PURE__ */ createAnimatedIcon(BanknoteArrowUpStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [19, 19],
      run: [
        [0],
        [0.13, 0, -0.5],
        [0.26, 0, 0.8],
        [0.39, 0, -0.6],
        [0.53, 0, 1.2],
        [0.71, 0, -1.4],
        [0.87, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 4, 5],
      origin: [10, 12],
      run: [
        [0],
        [0.13, 0, -0.3],
        [0.26, 0, 0.2],
        [0.39, 0, -0.4],
        [0.53, 0, 0.2],
        [0.71, -0.4, -1.6, -2],
        [0.87, 0, 0.3, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BanknoteArrowUp as BanknoteArrowUpIcon };
