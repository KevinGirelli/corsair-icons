"use client";
// Generated from icons/motion/castle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Castle as CastleStatic } from "@/registry/default/components/icons/castle";

export const Castle = /* @__PURE__ */ createAnimatedIcon(CastleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 5],
      run: [
        [0],
        [0.09, 0, -0.8, 0, 1, 1.15],
        [0.18],
        [0.46, 0, 0, 0, 1, 0.9],
        [0.6, 0, -0.9, 0, 1, 1.15],
        [0.76],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [14, 5],
      run: [
        [0],
        [0.14],
        [0.23, 0, -0.8, 0, 1, 1.15],
        [0.33],
        [0.47, 0, 0, 0, 1, 0.9],
        [0.61, 0, -0.9, 0, 1, 1.15],
        [0.77],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.1, 0, 0, -1],
        [0.23, 0, 0, 1],
        [0.46, 0, 0, 0, 1.02, 0.93],
        [0.6, 0, 0, 0, 0.97, 1.08],
        [0.76, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.47, 0, 0, 0, 1, 0.92],
        [0.61, 0, 0, 0, 1, 1.09],
        [0.78, 0, 0, 0, 1.01, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Castle as CastleIcon };
