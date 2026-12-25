"use client";
// Generated from icons/motion/chevrons-right-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronsRightLeft as ChevronsRightLeftStatic } from "@/registry/default/components/icons/chevrons-right-left";

export const ChevronsRightLeft = /* @__PURE__ */ createAnimatedIcon(ChevronsRightLeftStatic, {
  duration: 500,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [9, 12],
      run: [
        [0],
        [0.24, -2.4, 0, 0, 1.04, 0.95],
        [0.42, 1.2, 0, 0, 0.88, 1.06],
        [0.56, -1.6, 0, 12],
        [0.7, -0.7, 0, -9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [15, 12],
      run: [
        [0],
        [0.24, 2.4, 0, 0, 1.04, 0.95],
        [0.42, -1.2, 0, 0, 0.88, 1.06],
        [0.56, 1.6, 0, -12],
        [0.7, 0.7, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ChevronsRightLeft as ChevronsRightLeftIcon };
