"use client";
// Generated from icons/motion/a-arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AArrowDown as AArrowDownStatic } from "@/registry/default/components/icons/a-arrow-down";

export const AArrowDown = /* @__PURE__ */ createAnimatedIcon(AArrowDownStatic, {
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
        [0.24, 0, 0.1],
        [0.36, 0, 1.6],
        [0.48, 0, 0.2],
        [0.6, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2, 3],
      origin: [6.5, 16],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.9],
        [0.24, 0, 0, 0, 0.9],
        [0.36, 0, 0, 0, 0.8],
        [0.48, 0, 0, 0, 0.8],
        [0.6, 0, 0, 0, 0.7],
        [0.74, 0, 0, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { AArrowDown as AArrowDownIcon };
