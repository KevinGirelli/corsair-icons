"use client";
// Generated from icons/motion/credit-card-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CreditCardMinus as CreditCardMinusStatic } from "@/registry/default/components/icons/credit-card-minus";

export const CreditCardMinus = /* @__PURE__ */ createAnimatedIcon(CreditCardMinusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [19, 17],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.8, 1],
        [0.3, 0, 0, 0, 1.05, 1],
        [0.46, 0, 0, 0, 0.7, 1],
        [0.6, 0, 0, 0, 1.05, 1],
        [0.77, 0, 0, 0, 0.45, 1],
        [0.9, 0, 0, 0, 1.04, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [2, 12],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.94, 1],
        [0.3, 0, 0, 0, 1.01, 1],
        [0.46, 0, 0, 0, 0.9, 1],
        [0.6, 0, 0, 0, 1.01, 1],
        [0.77, 0, 0, -3, 0.97, 1.04],
        [0.9, 0, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { CreditCardMinus as CreditCardMinusIcon };
