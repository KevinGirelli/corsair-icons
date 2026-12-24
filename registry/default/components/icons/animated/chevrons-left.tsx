"use client";
// Generated from icons/motion/chevrons-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronsLeft as ChevronsLeftStatic } from "@/registry/default/components/icons/chevrons-left";

export const ChevronsLeft = /* @__PURE__ */ createAnimatedIcon(ChevronsLeftStatic, {
  duration: 500,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [13, 12],
      run: [
        [0],
        [0.2064, 1.6, 0, 0, 0.9, 1],
        [0.43, -3, 0, 0, 1.1, 1],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [6, 12],
      run: [
        [0],
        [0.36],
        [0.552, -2.5, 0, 0, 0.88, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { ChevronsLeft as ChevronsLeftIcon };
