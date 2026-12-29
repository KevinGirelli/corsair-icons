"use client";
// Generated from icons/motion/braces.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Braces as BracesStatic } from "@/registry/default/components/icons/braces";

export const Braces = /* @__PURE__ */ createAnimatedIcon(BracesStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [8, 12],
      run: [
        [0],
        [0.12, -1.5, 0, 0, 1.12, 0.97],
        [0.24, -0.8, 0, 0, 1.04, 1],
        [0.37, -2.1, 0, 0, 1.15, 0.94],
        [0.5, -1.9, 0, 0, 1.12, 0.95],
        [0.65, 2, 0, 0, 0.88, 1.04],
        [0.8, -0.4, 0, 0, 1.03, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [16, 12],
      run: [
        [0],
        [0.12],
        [0.24, 1.5, 0, 0, 1.12, 0.97],
        [0.37, 0.9, 0, 0, 1.05, 1],
        [0.5, 2.1, 0, 0, 1.15, 0.94],
        [0.65, -2, 0, 0, 0.88, 1.04],
        [0.8, 0.4, 0, 0, 1.03, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Braces as BracesIcon };
