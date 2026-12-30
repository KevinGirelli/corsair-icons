"use client";
// Generated from icons/motion/shopping-cart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShoppingCart as ShoppingCartStatic } from "@/registry/default/components/icons/shopping-cart";

export const ShoppingCart = /* @__PURE__ */ createAnimatedIcon(ShoppingCartStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [8, 21],
      run: [
        [0],
        [0.13, 1, 0, -6],
        [0.25, 0, 0, 2],
        [0.38, 1.8, 0, -9, 0.95],
        [0.51, 0, 0, 2],
        [0.69, 2, 0, -13, 0.86],
        [0.85, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, -0.9],
        [0.25, 0.7],
        [0.38, -1.2],
        [0.51, 0.9],
        [0.69, -0.4],
        [0.85, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ShoppingCart as ShoppingCartIcon };
