"use client";
// Generated from icons/motion/squares-subtract.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquaresSubtract as SquaresSubtractStatic } from "@/registry/default/components/icons/squares-subtract";

export const SquaresSubtract = /* @__PURE__ */ createAnimatedIcon(SquaresSubtractStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4, 5],
      run: [
        [0],
        [0.2, 1.7, 1.7],
        [0.32, 1.7, 1.7],
        [0.44, -1.02, -1.02],
        [0.66, 0.68, 0.68],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.4],
        [0.52, -1.8, -1.8],
        [0.72, 0.36, 0.36],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { SquaresSubtract as SquaresSubtractIcon };
