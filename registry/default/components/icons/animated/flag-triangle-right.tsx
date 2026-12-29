"use client";
// Generated from icons/motion/flag-triangle-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FlagTriangleRight as FlagTriangleRightStatic } from "@/registry/default/components/icons/flag-triangle-right";

export const FlagTriangleRight = /* @__PURE__ */ createAnimatedIcon(FlagTriangleRightStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [6, 22],
      run: [
        [0],
        [0.13, 0, -1, -3],
        [0.24, 0, -1.2, -5],
        [0.34, 0, -1.1, -4],
        [0.48, 0, -1.6, -7, 0.98, 1.04],
        [0.62, 0, 0.8, 8, 1.03, 0.95],
        [0.81, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FlagTriangleRight as FlagTriangleRightIcon };
