"use client";
// Generated from icons/motion/square-arrow-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareArrowRight as SquareArrowRightStatic } from "@/registry/default/components/icons/square-arrow-right";

export const SquareArrowRight = /* @__PURE__ */ createAnimatedIcon(SquareArrowRightStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, 2.6],
        [0.4, 3],
        [0.55, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1, 2],
      origin: [8, 12],
      run: [
        [0],
        [0.2, 0.8, 0, 0, 0.9, 1.06],
        [0.4, 1.8],
        [0.58, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { SquareArrowRight as SquareArrowRightIcon };
