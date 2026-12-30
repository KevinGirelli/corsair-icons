"use client";
// Generated from icons/motion/bone-fracture.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BoneFracture as BoneFractureStatic } from "@/registry/default/components/icons/bone-fracture";

export const BoneFracture = /* @__PURE__ */ createAnimatedIcon(BoneFractureStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0.3, -0.3, 1.5],
        [0.23],
        [0.36, 0.5, -0.5, -2],
        [0.49],
        [0.68, 0.9, -0.9, 2],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      origin: [12, 12],
      run: [
        [0],
        [0.11, -0.3, 0.3, 1.5],
        [0.23],
        [0.36, -0.5, 0.5, -2],
        [0.49],
        [0.68, -0.9, 0.9, 2],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [18, 18],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.08],
        [0.23, 0, 0, 0, 0.88, 0.88, 0.5],
        [0.36, 0, 0, 0, 1.1],
        [0.49, 0, 0, 0, 0.86, 0.86, 0.5],
        [0.68, 0, 0, 0, 1.12],
        [0.84, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3, 4],
      origin: [6, 6],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.06],
        [0.23, 0, 0, 0, 0.9, 0.9, 0.5],
        [0.36, 0, 0, 0, 1.08],
        [0.49, 0, 0, 0, 0.88, 0.88, 0.5],
        [0.68, 0, 0, 0, 1.12],
        [0.84, 0, 0, 0, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BoneFracture as BoneFractureIcon };
