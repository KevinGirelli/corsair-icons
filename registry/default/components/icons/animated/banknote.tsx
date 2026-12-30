"use client";
// Generated from icons/motion/banknote.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Banknote as BanknoteStatic } from "@/registry/default/components/icons/banknote";

export const Banknote = /* @__PURE__ */ createAnimatedIcon(BanknoteStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.98, 1.06],
        [0.28, 0, 0, 0, 1.02, 0.97],
        [0.42, 0, 0, 0, 0.97, 1.08],
        [0.56, 0, 0, 0, 1.03, 0.96],
        [0.75, 0, 0, 0, 1.03, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.8],
        [0.28, 0, 0, 0, 1.06],
        [0.42, 0, 0, 0, 0.75],
        [0.56, 0, 0, 0, 1.05],
        [0.75, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 7],
        [0.28, 0, 0, -6],
        [0.42, 0, 0, 7.5],
        [0.56, 0, 0.4, -5],
        [0.75, 0, -1],
        [0.9, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Banknote as BanknoteIcon };
