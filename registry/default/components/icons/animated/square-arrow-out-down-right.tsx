"use client";
// Generated from icons/motion/square-arrow-out-down-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareArrowOutDownRight as SquareArrowOutDownRightStatic } from "@/registry/default/components/icons/square-arrow-out-down-right";

export const SquareArrowOutDownRight = /* @__PURE__ */ createAnimatedIcon(SquareArrowOutDownRightStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      run: [
        [0],
        [0.08, 1, 1],
        [0.17],
        [0.25, 1, 1],
        [0.34, -0.4, -0.4],
        [0.52, 2.8, 2.8],
        [0.66, 2.3, 2.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.36],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.44],
        [0.64, 1.7, 1.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { SquareArrowOutDownRight as SquareArrowOutDownRightIcon };
