"use client";
// Generated from icons/motion/pocket-knife.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PocketKnife as PocketKnifeStatic } from "@/registry/default/components/icons/pocket-knife";

export const PocketKnife = /* @__PURE__ */ createAnimatedIcon(PocketKnifeStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5, 13.2],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.94],
        [0.24],
        [0.36, 0, 0, 0, 1, 0.92],
        [0.48, 0, 0, 0, 1, 0.9],
        [0.64, 0, 0, 2, 1, 1.07],
        [0.82, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: [20, 8.8],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.05],
        [0.24],
        [0.36, 0, 0, 0, 1, 1.08],
        [0.48, 0, 0, 0, 1, 0.98],
        [0.64, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 3],
        [0.24, 0, 0, -1],
        [0.36, 0, 0, -4],
        [0.48, 0, 0, 1],
        [0.64, 0, 0, -6.5],
        [0.82, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { PocketKnife as PocketKnifeIcon };
