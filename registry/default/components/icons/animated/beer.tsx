"use client";
// Generated from icons/motion/beer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Beer as BeerStatic } from "@/registry/default/components/icons/beer";

export const Beer = /* @__PURE__ */ createAnimatedIcon(BeerStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      origin: [10, 21],
      run: [
        [0],
        [0.11, 0, 0, 5],
        [0.22, 0, 0, -1.5],
        [0.34, 0, 0, 6.5],
        [0.46, 0, 0, -2],
        [0.57, 0, 0.4, -1],
        [0.72, 0, -1, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [11, 8],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 0.94],
        [0.22, 0, 0, 0, 1, 1.05],
        [0.34, 0, 0, 0, 1, 0.9],
        [0.46, 0, 0, 0, 1, 1.06],
        [0.57, 0, 0, 0, 1, 0.9],
        [0.73, 0, -0.2, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [11, 18],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 0.94],
        [0.22, 0, 0, 0, 1, 1.04],
        [0.34, 0, 0, 0, 1, 0.9],
        [0.46, 0, 0, 0, 1, 1.05],
        [0.57, 0, 0, 0, 1, 0.82],
        [0.74, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Beer as BeerIcon };
