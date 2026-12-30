"use client";
// Generated from icons/motion/banknote-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BanknoteX as BanknoteXStatic } from "@/registry/default/components/icons/banknote-x";

export const BanknoteX = /* @__PURE__ */ createAnimatedIcon(BanknoteXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 4, 5],
      origin: [10, 12],
      run: [
        [0],
        [0.13, 0.4, -0.3],
        [0.26, -0.8],
        [0.39, 0.4, -0.3],
        [0.52, -1],
        [0.7, -0.6, -1.1, -4],
        [0.86, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 3],
      origin: [19.5, 19.5],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.8],
        [0.26, 0, 0, -6, 1.1],
        [0.39, 0, 0, 0, 0.75],
        [0.52, 0, 0, 6, 1.12],
        [0.7, 0, 0, 0, 0.7],
        [0.86, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BanknoteX as BanknoteXIcon };
