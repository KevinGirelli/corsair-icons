"use client";
// Generated from icons/motion/tube-lotion.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TubeLotion as TubeLotionStatic } from "@/registry/default/components/icons/tube-lotion";

export const TubeLotion = /* @__PURE__ */ createAnimatedIcon(TubeLotionStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, -0.8, 5],
        [0.23, 0, 0, -1],
        [0.35, 0, 0.5, -6],
        [0.46, 0, 0, 1],
        [0.54, 0, 0, 0, 1.01, 0.97],
        [0.68, 0, -1, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.12],
        [0.23, 0, 0, 0, 1, 0.92],
        [0.35, 0, 0, 0, 1, 0.86],
        [0.46, 0, 0, 0, 1, 1.04],
        [0.54, 0, 0, 0, 0.97, 0.84],
        [0.69, 0, 0, 0, 1, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 18],
      run: [
        [0],
        [0.23],
        [0.35, 0, 0, 0, 1, 1.06],
        [0.46],
        [0.54, 0, 0, 0, 1, 0.84],
        [0.68, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { TubeLotion as TubeLotionIcon };
