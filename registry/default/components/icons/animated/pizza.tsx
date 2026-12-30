"use client";
// Generated from icons/motion/pizza.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pizza as PizzaStatic } from "@/registry/default/components/icons/pizza";

export const Pizza = /* @__PURE__ */ createAnimatedIcon(PizzaStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11.5, 14.5],
      run: [
        [0],
        [0.24, 0, 0, -6],
        [0.36, 0, 0, 5],
        [0.48, 0, 0, -10],
        [0.6, 0, 0, 8],
        [0.76, -0.4, -0.2, -13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [19.9, 13.2],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.96],
        [0.24, 0, 0, 0, 1.02],
        [0.36, 0, 0, 0, 0.94],
        [0.6, 0, 0, 0, 0.9],
        [0.76, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [21, 21],
      run: [
        [0],
        [0.12, 0.4, 0.4],
        [0.24, 0, 0, 1.5],
        [0.36, 0.7, 0.7, -1],
        [0.48, 0, 0, 3],
        [0.6, 0.9, 0.9, -2],
        [0.76, -0.6, -0.6, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Pizza as PizzaIcon };
