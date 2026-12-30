"use client";
// Generated from icons/motion/credit-card-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CreditCardX as CreditCardXStatic } from "@/registry/default/components/icons/credit-card-x";

export const CreditCardX = /* @__PURE__ */ createAnimatedIcon(CreditCardXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [19, 17],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.12],
        [0.26, 0, 0, 0, 0.85],
        [0.4, 0, 0, 0, 1.14],
        [0.54, 0, 0, 0, 0.8],
        [0.72, 0, 0, -7, 1.17],
        [0.87, 0, 0, 3, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [9, 12],
      run: [
        [0],
        [0.13, -0.7],
        [0.26, 0.4],
        [0.4, -0.9],
        [0.54, 0.4, -0.4],
        [0.72, -1.2, 0, -3],
        [0.87, 0.2, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { CreditCardX as CreditCardXIcon };
