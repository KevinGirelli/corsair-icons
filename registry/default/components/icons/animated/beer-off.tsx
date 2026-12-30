"use client";
// Generated from icons/motion/beer-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BeerOff as BeerOffStatic } from "@/registry/default/components/icons/beer-off";

export const BeerOff = /* @__PURE__ */ createAnimatedIcon(BeerOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [5, 6],
      origin: [12, 8],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 1, 0.45],
        [0.22, 0, 0, 0, 1, 1, 0.9],
        [0.34, 0, 0, 0, 1, 1, 0.35],
        [0.46, 0, 0, 0, 1, 1, 0.9],
        [0.58, 0, 0, 0, 1, 1, 0.4],
        [0.74],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 7],
      origin: [12, 18],
      run: [
        [0],
        [0.22, 0, 0, 0, 1, 0.92],
        [0.34],
        [0.46, 0, 0, 0, 1, 0.88],
        [0.58, 0, 0, 0, 1, 0.82],
        [0.74, 0, 0, 0, 1, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.34],
        [0.46, 0, 0, 0, 1.02],
        [0.58, 0, 0, 0, 0.88],
        [0.73, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, -2],
        [0.22, 0, 0, 2],
        [0.34, 0, 0, -3.5],
        [0.46, 0, 0, 2.5],
        [0.58, 0, 0, 1],
        [0.73, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BeerOff as BeerOffIcon };
