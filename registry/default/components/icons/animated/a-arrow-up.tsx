"use client";
// Generated from icons/motion/a-arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AArrowUp as AArrowUpStatic } from "@/registry/default/components/icons/a-arrow-up";

export const AArrowUp = /* @__PURE__ */ createAnimatedIcon(AArrowUpStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12, 0, 1.2],
        [0.26, 0, -2],
        [0.6, 0, -1.6],
        [0.78, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.1],
        [0.2, 0, 0.9],
        [0.36, 0, -1.8],
        [0.62, 0, -1.8],
        [0.8, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      origin: [6.5, 13],
      run: [
        [0],
        [0.1],
        [0.2, 0, 0.9],
        [0.36, 0, -1.8],
        [0.48, 0, 0.6, 0, 1.308, 1],
        [0.62, 0, 0.6, 0, 1.308, 1],
        [0.8, 0, -0.4, 0, 0.897, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { AArrowUp as AArrowUpIcon };
