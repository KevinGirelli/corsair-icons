"use client";
// Generated from icons/motion/shopping-basket.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShoppingBasket as ShoppingBasketStatic } from "@/registry/default/components/icons/shopping-basket";

export const ShoppingBasket = /* @__PURE__ */ createAnimatedIcon(ShoppingBasketStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [19, 11],
      run: [
        [0],
        [0.14, 0, 0, 12],
        [0.28, 0, 0, -4],
        [0.43, 0, 0, 15],
        [0.58, 0, 0, -5],
        [0.74, 0, 0, 16],
        [0.89, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      origin: [5, 11],
      run: [
        [0],
        [0.18, 0, 0, -12],
        [0.32, 0, 0, 4],
        [0.47, 0, 0, -15],
        [0.62, 0, 0, 5],
        [0.76, 0, 0, -16],
        [0.89, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.14, 0, 0.2],
        [0.28, 0, -0.8],
        [0.43, 0, 0.3],
        [0.58, 0, -1, 2],
        [0.74, 0, -0.4, -4],
        [0.89, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ShoppingBasket as ShoppingBasketIcon };
