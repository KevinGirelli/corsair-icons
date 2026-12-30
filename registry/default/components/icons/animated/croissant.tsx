"use client";
// Generated from icons/motion/croissant.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Croissant as CroissantStatic } from "@/registry/default/components/icons/croissant";

export const Croissant = /* @__PURE__ */ createAnimatedIcon(CroissantStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [16.4, 8.4],
      run: [
        [0],
        [0.12, 0, 0, -4],
        [0.23, 0, 0, 2],
        [0.35, 0, 0, -5.5],
        [0.46, 0, 0, 2],
        [0.59, 0, 0, -8],
        [0.75, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [8.4, 16.4],
      run: [
        [0],
        [0.12, 0, 0, 4],
        [0.23, 0, 0, -2],
        [0.35, 0, 0, 5.5],
        [0.46, 0, 0, -2],
        [0.59, 0, 0, 8],
        [0.75, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [9, 9],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.97],
        [0.23, 0, 0, 0, 1.01],
        [0.35, 0, 0, 0, 0.95],
        [0.46, 0, 0, 0, 1.01],
        [0.59, 0, 0, 0, 0.91],
        [0.75, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -2],
        [0.23, 0, 0, 1],
        [0.35, 0, 0, -3.5],
        [0.46, 0, 0, 1],
        [0.59, 0, 0, 0, 0.96],
        [0.75, 0, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  map: { sharp: [0, 1, 2, 3, 4] },
});
export { Croissant as CroissantIcon };
