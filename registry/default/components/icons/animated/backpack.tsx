"use client";
// Generated from icons/motion/backpack.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Backpack as BackpackStatic } from "@/registry/default/components/icons/backpack";

export const Backpack = /* @__PURE__ */ createAnimatedIcon(BackpackStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, -3],
        [0.24, 0, 0, 3],
        [0.37],
        [0.5, 0, 0, 0, 1.03, 0.97],
        [0.66, 0, -1.6, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, -3, 1.1, 1.06],
        [0.24, 0, 0, 3, 1.1, 0.94],
        [0.37],
        [0.5, 0, 0, 0, 1.03, 0.97],
        [0.66, 0, -1.6, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.12, -0.628, 0.016, -3],
        [0.24, 0.628, 0.016, 3],
        [0.37, 0.6, 0.2, 5],
        [0.5, 0, 0.36, 0, 1.03, 0.97],
        [0.66, -0.837, -1.571, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [12, 6],
      run: [
        [0],
        [0.12, -0.837, 0.022, -3],
        [0.24, 0.837, 0.022, 3],
        [0.37, 0, 0, 0, 1, 1.08],
        [0.5, 0, 0.48, 0, 1.03, 0.892],
        [0.66, -1.116, -1.561, -4, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Backpack as BackpackIcon };
