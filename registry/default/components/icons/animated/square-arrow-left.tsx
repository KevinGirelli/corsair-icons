"use client";
// Generated from icons/motion/square-arrow-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareArrowLeft as SquareArrowLeftStatic } from "@/registry/default/components/icons/square-arrow-left";

export const SquareArrowLeft = /* @__PURE__ */ createAnimatedIcon(SquareArrowLeftStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, -2.6],
        [0.4, -3],
        [0.55, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1, 2],
      origin: [16, 12],
      run: [
        [0],
        [0.2, -0.8, 0, 0, 0.9, 1.06],
        [0.4, -1.8],
        [0.58, -2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { SquareArrowLeft as SquareArrowLeftIcon };
