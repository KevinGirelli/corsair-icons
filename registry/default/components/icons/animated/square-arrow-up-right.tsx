"use client";
// Generated from icons/motion/square-arrow-up-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareArrowUpRight as SquareArrowUpRightStatic } from "@/registry/default/components/icons/square-arrow-up-right";

export const SquareArrowUpRight = /* @__PURE__ */ createAnimatedIcon(SquareArrowUpRightStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.16, -2.2, 2.2],
        [0.3, -0.7, 0.7],
        [0.42, -1.1, 1.1],
        [0.54, 2.7, -2.7],
        [0.62, 2.2, -2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.36],
    },
    {
      parts: [2],
      origin: [3, 21],
      run: [
        [0],
        [0.46],
        [0.6, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { SquareArrowUpRight as SquareArrowUpRightIcon };
