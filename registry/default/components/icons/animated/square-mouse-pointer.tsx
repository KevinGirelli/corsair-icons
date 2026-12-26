"use client";
// Generated from icons/motion/square-mouse-pointer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareMousePointer as SquareMousePointerStatic } from "@/registry/default/components/icons/square-mouse-pointer";

export const SquareMousePointer = /* @__PURE__ */ createAnimatedIcon(SquareMousePointerStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [17, 17],
      run: [
        [0],
        [0.1, -1.9, -1.9, 0, 0.8],
        [0.32, -1.9, -1.9, 0, 0.8],
        [0.42, -1.5, -1.5, 10, 0.82],
        [0.54, -1.5, -1.5, -10, 0.82],
        [0.72, 0.8, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [3, 21],
      run: [
        [0],
        [0.05],
        [0.14, 0, 0, 0, 1.03, 0.91],
        [0.3, 0, 0, 0, 1.03, 0.91],
        [0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { SquareMousePointer as SquareMousePointerIcon };
