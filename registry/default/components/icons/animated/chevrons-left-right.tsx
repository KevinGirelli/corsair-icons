"use client";
// Generated from icons/motion/chevrons-left-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronsLeftRight as ChevronsLeftRightStatic } from "@/registry/default/components/icons/chevrons-left-right";

export const ChevronsLeftRight = /* @__PURE__ */ createAnimatedIcon(ChevronsLeftRightStatic, {
  duration: 500,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [4, 12],
      run: [
        [0],
        [0.16, 1, 0, 0, 0.92, 1.05],
        [0.32, -1.3, 0, 0, 1.06, 0.94],
        [0.44, -0.2, 0, 0, 0.92, 1.05],
        [0.64, -2.5, 0, 0, 1.1, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [20, 12],
      run: [
        [0],
        [0.16, -1, 0, 0, 0.92, 1.05],
        [0.32, 1.3, 0, 0, 1.06, 0.94],
        [0.44, 0.2, 0, 0, 0.92, 1.05],
        [0.64, 2.5, 0, 0, 1.1, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { ChevronsLeftRight as ChevronsLeftRightIcon };
