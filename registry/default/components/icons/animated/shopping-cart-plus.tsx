"use client";
// Generated from icons/motion/shopping-cart-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShoppingCartPlus as ShoppingCartPlusStatic } from "@/registry/default/components/icons/shopping-cart-plus";

export const ShoppingCartPlus = /* @__PURE__ */ createAnimatedIcon(ShoppingCartPlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [19, 5],
      run: [
        [0],
        [0.13, 0, -0.6, 0, 0.8],
        [0.27],
        [0.41, 0, -0.8, 0, 0.75],
        [0.56],
        [0.71, 0, -1.1, 0, 0.7],
        [0.86, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2, 3, 4, 5, 6],
      origin: [13, 22],
      run: [
        [0],
        [0.16],
        [0.28, 0, 0, 0, 1.02, 0.95],
        [0.43, 0, 0, 0, 0.99, 1.01],
        [0.58, 0, 0, 0, 1.03, 0.91],
        [0.71, 0, 0, -2],
        [0.87, 0, 0, 0, 1.03, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ShoppingCartPlus as ShoppingCartPlusIcon };
