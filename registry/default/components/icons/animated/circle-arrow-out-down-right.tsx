"use client";
// Generated from icons/motion/circle-arrow-out-down-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleArrowOutDownRight as CircleArrowOutDownRightStatic } from "@/registry/default/components/icons/circle-arrow-out-down-right";

export const CircleArrowOutDownRight = /* @__PURE__ */ createAnimatedIcon(CircleArrowOutDownRightStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, -0.2, -0.2, 3.6],
        [0.21, -0.2, -0.2, -3.6],
        [0.3, -0.2, -0.2, 3.6],
        [0.39, -0.4, -0.4, -3],
        [0.54, 2.6, 2.6],
        [0.64, 1.8, 1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.39, 0, 0, 0, 1.04],
        [0.55, -1.6, -1.6, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { CircleArrowOutDownRight as CircleArrowOutDownRightIcon };
