"use client";
// Generated from icons/motion/popcorn.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Popcorn as PopcornStatic } from "@/registry/default/components/icons/popcorn";

export const Popcorn = /* @__PURE__ */ createAnimatedIcon(PopcornStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 8],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.04, 0.86],
        [0.25, 0, -2.3, -5],
        [0.42, 0, -2.1, 6],
        [0.58, 0, 0.35, 0, 1.04, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1, 2, 3],
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.04, 0.92],
        [0.25, 0, -1.2],
        [0.36],
        [0.5],
        [0.58, 0, 0, 0, 1.05, 0.929],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Popcorn as PopcornIcon };
