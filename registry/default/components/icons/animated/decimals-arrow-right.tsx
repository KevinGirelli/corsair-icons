"use client";
// Generated from icons/motion/decimals-arrow-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DecimalsArrowRight as DecimalsArrowRightStatic } from "@/registry/default/components/icons/decimals-arrow-right";

export const DecimalsArrowRight = /* @__PURE__ */ createAnimatedIcon(DecimalsArrowRightStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.14, 1.2],
        [0.26, 1.2],
        [0.42, 2.4],
        [0.72, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [17.5, 11],
      run: [
        [0],
        [0.08],
        [0.2, 1.2, -0.6, 8],
        [0.32, 1.6, 0, -4],
        [0.46, 2.3, -0.6, 8],
        [0.58, 2.3],
        [0.72, 2.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [8.5, 11],
      run: [
        [0],
        [0.16],
        [0.28, 0.5, -0.6, 6],
        [0.4, 1, 0, -6],
        [0.54, 1.6, -0.6, 6],
        [0.64, 2.3],
        [0.72, 2.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.44],
        [0.52, 0.8, -1.6],
        [0.59, 1.4],
        [0.66, 2.1, -1.1],
        [0.72, 2.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { DecimalsArrowRight as DecimalsArrowRightIcon };
