"use client";
// Generated from icons/motion/credit-card-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CreditCardPlus as CreditCardPlusStatic } from "@/registry/default/components/icons/credit-card-plus";

export const CreditCardPlus = /* @__PURE__ */ createAnimatedIcon(CreditCardPlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [19, 17],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.05],
        [0.24, 0, 0, 0, 0.85],
        [0.36, 0, 0, 0, 1.06],
        [0.48, 0, 0, 0, 0.82],
        [0.66, 0, 0, -7, 1.1],
        [0.82, 0, 0, 3, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [9, 12],
      run: [
        [0],
        [0.12, -1, -0.4],
        [0.24, 0.2],
        [0.36, -1.1, -0.4],
        [0.48, 0.2],
        [0.66, -1.2, -0.6],
        [0.82, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { CreditCardPlus as CreditCardPlusIcon };
