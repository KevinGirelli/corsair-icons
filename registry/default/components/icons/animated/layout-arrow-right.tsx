"use client";
// Generated from icons/motion/layout-arrow-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutArrowRight as LayoutArrowRightStatic } from "@/registry/default/components/icons/layout-arrow-right";

export const LayoutArrowRight = /* @__PURE__ */ createAnimatedIcon(LayoutArrowRightStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      run: [
        [0],
        [0.12, -1.5],
        [0.3, 2],
        [0.58, 2],
        [0.78, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [17.5, 10],
      run: [
        [0],
        [0.12],
        [0.24, 0.5, 0, -7],
        [0.42, 1.8],
        [0.64, 1.8],
        [0.84, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [6.5, 10],
      run: [
        [0],
        [0.24],
        [0.36, 0.4, 0, -9],
        [0.54, 2.4],
        [0.6, 2.3],
        [0.8, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { LayoutArrowRight as LayoutArrowRightIcon };
