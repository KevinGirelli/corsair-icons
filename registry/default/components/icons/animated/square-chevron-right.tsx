"use client";
// Generated from icons/motion/square-chevron-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareChevronRight as SquareChevronRightStatic } from "@/registry/default/components/icons/square-chevron-right";

export const SquareChevronRight = /* @__PURE__ */ createAnimatedIcon(SquareChevronRightStatic, {
  duration: 620,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1860,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.09, 3],
        [0.18, 0.8],
        [0.27, 3],
        [0.36, 0.8],
        [0.52, -1.6],
        [0.64, 3.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.09],
        [0.15, 0.6],
        [0.27],
        [0.33, 0.6],
        [0.62],
        [0.72, 1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SquareChevronRight as SquareChevronRightIcon };
