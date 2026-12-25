"use client";
// Generated from icons/motion/layout-arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutArrowDown as LayoutArrowDownStatic } from "@/registry/default/components/icons/layout-arrow-down";

export const LayoutArrowDown = /* @__PURE__ */ createAnimatedIcon(LayoutArrowDownStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0, 0, -11],
        [0.2, 0, -11],
        [0.56, 0, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0, 0, 11],
        [0.2, 0, 13, 0, 1, 1, 0],
        [0.46, 0, -2.4, 0, 1, 1, 0],
        [0.7, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [18, 3],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.806],
        [0.56, 0, 0, 0, 1, 1.067],
        [1],
      ],
      easing: ["", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      origin: [18, 21],
      run: [
        [0],
        [0.2, 0, -3.5, 0, 1.1, 1],
        [0.56, 0, 1.2, 0, 0.92, 1],
        [1],
      ],
      easing: ["", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { LayoutArrowDown as LayoutArrowDownIcon };
