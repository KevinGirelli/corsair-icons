"use client";
// Generated from icons/motion/square-arrow-right-exit.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareArrowRightExit as SquareArrowRightExitStatic } from "@/registry/default/components/icons/square-arrow-right-exit";

export const SquareArrowRightExit = /* @__PURE__ */ createAnimatedIcon(SquareArrowRightExitStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.14, -3.2],
        [0.24, -3.2],
        [0.35, 1.2],
        [0.43, 1],
        [0.54, -3],
        [0.66, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      origin: [12, 3],
      run: [
        [0],
        [0.25],
        [0.38, 0, 0, 6],
        [0.54, 0, 0, -5],
        [0.7, 0, 0, 6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { SquareArrowRightExit as SquareArrowRightExitIcon };
