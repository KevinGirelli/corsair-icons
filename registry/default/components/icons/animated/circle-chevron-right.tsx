"use client";
// Generated from icons/motion/circle-chevron-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleChevronRight as CircleChevronRightStatic } from "@/registry/default/components/icons/circle-chevron-right";

export const CircleChevronRight = /* @__PURE__ */ createAnimatedIcon(CircleChevronRightStatic, {
  duration: 620,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1860,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 1.8],
        [0.24, -0.4],
        [0.48, -1, 0, 0, 0.92],
        [0.62, 3.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0.8],
        [0.3, 0, 0, 0, 1.05],
        [0.48, 0, 0, 0, 1.07],
        [0.64, 1.6, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { CircleChevronRight as CircleChevronRightIcon };
