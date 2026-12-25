"use client";
// Generated from icons/motion/square-arrow-right-enter.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareArrowRightEnter as SquareArrowRightEnterStatic } from "@/registry/default/components/icons/square-arrow-right-enter";

export const SquareArrowRightEnter = /* @__PURE__ */ createAnimatedIcon(SquareArrowRightEnterStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12, -2.6],
        [0.32, 1.6],
        [0.38, 1.4],
        [0.5, -3],
        [0.72, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.34],
        [0.41, 1],
        [0.5],
        [0.6],
        [0.74, 0, 0, 0, 0.93, 1.06],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.36],
    },
  ],
});
export { SquareArrowRightEnter as SquareArrowRightEnterIcon };
