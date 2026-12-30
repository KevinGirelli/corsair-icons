"use client";
// Generated from icons/motion/anvil.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Anvil as AnvilStatic } from "@/registry/default/components/icons/anvil";

export const Anvil = /* @__PURE__ */ createAnimatedIcon(AnvilStatic, {
  duration: 675,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2025,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [12, 17],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 0.94],
        [0.2, 0, 0, 0, 1, 1.01],
        [0.31, 0, 0, 0, 1, 0.92],
        [0.41, 0, 0, 0, 1, 1.02],
        [0.52, 0, 0, 0, 1, 0.88],
        [0.66, 0, 0, 0, 1, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [12, 17],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.03, 1],
        [0.2],
        [0.31, 0, 0, 0, 1.05, 1],
        [0.41],
        [0.52, 0, 0, 0, 1.08, 0.95],
        [0.67, 0, 0, 0, 0.96, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.1, 0, 0, -0.6],
        [0.2],
        [0.31, 0, 0, 0.9],
        [0.41],
        [0.52, 0, 0, -1],
        [0.65, 0, -1, 2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Anvil as AnvilIcon };
