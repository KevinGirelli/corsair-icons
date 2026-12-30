"use client";
// Generated from icons/motion/currency.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Currency as CurrencyStatic } from "@/registry/default/components/icons/currency";

export const Currency = /* @__PURE__ */ createAnimatedIcon(CurrencyStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 12],
        [0.26, 0, 0, -8],
        [0.39, 0, 0, 15],
        [0.52, 0, 0, -12],
        [0.7, 0, 0, 17.5],
        [0.86, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 1],
        [0.26, -0.3, 0, 0, 0.95],
        [0.39, 1.3],
        [0.52, -0.4, 0, 0, 0.92],
        [0.7, 0, -0.6, 0, 1.05],
        [0.86, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Currency as CurrencyIcon };
