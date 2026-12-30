"use client";
// Generated from icons/motion/banknote-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BanknoteCheck as BanknoteCheckStatic } from "@/registry/default/components/icons/banknote-check";

export const BanknoteCheck = /* @__PURE__ */ createAnimatedIcon(BanknoteCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 3, 4],
      origin: [10, 12],
      run: [
        [0],
        [0.14, 0, -0.5, 0, 0.96, 1],
        [0.29],
        [0.44, 0, -0.7, -2, 0.92, 1],
        [0.58],
        [0.74, -0.7, -0.8, 2],
        [0.88, 0, 0, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [19, 19],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.85],
        [0.29, 0, 0, 0, 1.02],
        [0.44, 0, 0, 0, 0.8],
        [0.58, 0, 0, 0, 0.7],
        [0.74, 0, 0, 0, 1.18],
        [0.88, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BanknoteCheck as BanknoteCheckIcon };
