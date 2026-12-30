"use client";
// Generated from icons/motion/toilet.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Toilet as ToiletStatic } from "@/registry/default/components/icons/toilet";

export const Toilet = /* @__PURE__ */ createAnimatedIcon(ToiletStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [11, 18],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.97],
        [0.28, 0, 0, 0, 1, 0.94],
        [0.4, 0, 0, 0, 1, 0.96],
        [0.51, 0, 0, 0, 1, 0.92],
        [0.65, 0, 0, 0, 1, 1.05],
        [0.82, 0, 0, 0, 1, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, -1.5],
        [0.28, 0, 0, 1.5],
        [0.4, 0, 0, -2],
        [0.51, 0, 0.4],
        [0.65, 0, -1.1, 3],
        [0.82, 0, 0, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Toilet as ToiletIcon };
