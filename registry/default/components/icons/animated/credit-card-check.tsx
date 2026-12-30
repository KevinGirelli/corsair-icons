"use client";
// Generated from icons/motion/credit-card-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CreditCardCheck as CreditCardCheckStatic } from "@/registry/default/components/icons/credit-card-check";

export const CreditCardCheck = /* @__PURE__ */ createAnimatedIcon(CreditCardCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [18, 19],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.75],
        [0.32, 0, 0, 0, 0.8],
        [0.5, 0, 0, 0, 0.7],
        [0.69, 0, 0, 0, 1.18],
        [0.85, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [10, 12],
      run: [
        [0],
        [0.16, -0.6],
        [0.32, 0.2],
        [0.5, -1.1, 0, -2],
        [0.69, 0, -0.8, 2],
        [0.85, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { CreditCardCheck as CreditCardCheckIcon };
