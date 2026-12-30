"use client";
// Generated from icons/motion/circle-euro.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleEuro as CircleEuroStatic } from "@/registry/default/components/icons/circle-euro";

export const CircleEuro = /* @__PURE__ */ createAnimatedIcon(CircleEuroStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 1.2, 0, 8],
        [0.29, -1.3, 0, -9],
        [0.44, 1.5, 0, 11],
        [0.59, -1.6, 0, -13],
        [0.77, 0.8, 0, 7],
        [0.91, -0.3, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.44],
        [0.59, 0, 0.3],
        [0.77, 0, 0, 0, 1.03, 0.91],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { CircleEuro as CircleEuroIcon };
