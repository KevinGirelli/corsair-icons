"use client";
// Generated from icons/motion/shopping-bag.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShoppingBag as ShoppingBagStatic } from "@/registry/default/components/icons/shopping-bag";

export const ShoppingBag = /* @__PURE__ */ createAnimatedIcon(ShoppingBagStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 10],
      run: [
        [0],
        [0.14, 0, 0.4, 0, 1, 1.12],
        [0.27, 0, 0, 0, 0.98, 0.84],
        [0.41, 0, 0.8, 0, 1, 1.18],
        [0.55, 0, 0, 0, 0.95, 0.8],
        [0.73, 0, -1, 0, 1.04, 1.2],
        [0.88, 0, 0.2, 0, 1, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.02, 0.97],
        [0.27],
        [0.41, 0, 0, 0, 1.03, 0.94],
        [0.55],
        [0.73, 0, -1, 0, 0.98, 1.03],
        [0.88, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 2],
      run: [
        [0],
        [0.27, 0, 0, 3],
        [0.55, 0, 0, -4],
        [0.73, 0, 0, 6.3],
        [0.88, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { ShoppingBag as ShoppingBagIcon };
