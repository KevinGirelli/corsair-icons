"use client";
// Generated from icons/motion/banknote-arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BanknoteArrowDown as BanknoteArrowDownStatic } from "@/registry/default/components/icons/banknote-arrow-down";

export const BanknoteArrowDown = /* @__PURE__ */ createAnimatedIcon(BanknoteArrowDownStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [19, 19],
      run: [
        [0],
        [0.12, 0, 0.7],
        [0.23, 0, 0.1],
        [0.35, 0, 1.1],
        [0.47, 0, 0.1],
        [0.65, 0, 1.5],
        [0.83, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.9],
        [0.28, 0, 0, 0, 1.05],
        [0.42, 0, 0, 0, 0.85],
        [0.56, 0, 0, 0, 0.95],
        [0.7, 0, 0, 0, 0.6],
        [0.86, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2, 4],
      origin: [10, 12],
      run: [
        [0],
        [0.12, -0.4, -0.3],
        [0.28, 0, 0.1, 0.5],
        [0.42, -0.4, -0.4, -1],
        [0.56, 0, 0.1, 0.5],
        [0.7, -0.6, -1, -3],
        [0.86, 0, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BanknoteArrowDown as BanknoteArrowDownIcon };
