"use client";
// Generated from icons/motion/rectangle-ellipsis.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RectangleEllipsis as RectangleEllipsisStatic } from "@/registry/default/components/icons/rectangle-ellipsis";

export const RectangleEllipsis = /* @__PURE__ */ createAnimatedIcon(RectangleEllipsisStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [7, 12],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.14, 0, 0, 0, 0.4, 0.4, 0],
        [0.17, 0, 0, 0, 0.6],
        [0.27, 0, 0, 0, 1.32],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.4, 0.4, 0],
        [0.35, 0, 0, 0, 0.6],
        [0.45, 0, 0, 0, 1.32],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [17, 12],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.5, 0, 0, 0, 0.4, 0.4, 0],
        [0.53, 0, 0, 0, 0.6],
        [0.63, 0, 0, 0, 1.32],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 18],
      run: [
        [0],
        [0.16],
        [0.24, 0, 0.6, 0, 1.02, 0.92],
        [0.34],
        [0.42, 0, 0.6, 0, 1.02, 0.92],
        [0.52],
        [0.6, 0, 0.6, 0, 1.02, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { RectangleEllipsis as RectangleEllipsisIcon };
