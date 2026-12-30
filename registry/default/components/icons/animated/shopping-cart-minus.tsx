"use client";
// Generated from icons/motion/shopping-cart-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShoppingCartMinus as ShoppingCartMinusStatic } from "@/registry/default/components/icons/shopping-cart-minus";

export const ShoppingCartMinus = /* @__PURE__ */ createAnimatedIcon(ShoppingCartMinusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [19, 5],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.7, 1],
        [0.28, 0, 0, 0, 1.05, 1],
        [0.42, 0, 0, 0, 0.65, 1],
        [0.56, 0, 0, 0, 1.05, 1],
        [0.74, 0, -0.8, 0, 0.55, 1],
        [0.89, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 3, 4, 5],
      origin: [13, 22],
      run: [
        [0],
        [0.2, 0, 0, -2],
        [0.34, 0, 0, 1],
        [0.48, 0, -0.4, -3],
        [0.61, 0, 0, 1],
        [0.78, 0, -1.1, -3],
        [0.91, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ShoppingCartMinus as ShoppingCartMinusIcon };
