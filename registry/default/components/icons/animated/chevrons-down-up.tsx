"use client";
// Generated from icons/motion/chevrons-down-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronsDownUp as ChevronsDownUpStatic } from "@/registry/default/components/icons/chevrons-down-up";

export const ChevronsDownUp = /* @__PURE__ */ createAnimatedIcon(ChevronsDownUpStatic, {
  duration: 500,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 9],
      run: [
        [0],
        [0.2, 0, -2, 0, 1.06, 0.94],
        [0.42, 0, 1.2, 0, 0.88, 1.07],
        [0.54, 0, -0.6],
        [0.68, 0, 1.2, 0, 0.88, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 15],
      run: [
        [0],
        [0.2, 0, 2, 0, 1.06, 0.94],
        [0.42, 0, -1.2, 0, 0.88, 1.07],
        [0.54, 0, 0.6],
        [0.68, 0, -1.2, 0, 0.88, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", 0.5],
    },
  ],
});
export { ChevronsDownUp as ChevronsDownUpIcon };
