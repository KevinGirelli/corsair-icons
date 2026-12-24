"use client";
// Generated from icons/motion/chevrons-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronsUp as ChevronsUpStatic } from "@/registry/default/components/icons/chevrons-up";

export const ChevronsUp = /* @__PURE__ */ createAnimatedIcon(ChevronsUpStatic, {
  duration: 500,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.2064, 0, 1.6, 0, 1, 0.9],
        [0.43, 0, -3, 0, 1, 1.1],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 6],
      run: [
        [0],
        [0.36],
        [0.552, 0, -2.5, 0, 1.05, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { ChevronsUp as ChevronsUpIcon };
