"use client";
// Generated from icons/motion/square-dashed-mouse-pointer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDashedMousePointer as SquareDashedMousePointerStatic } from "@/registry/default/components/icons/square-dashed-mouse-pointer";

export const SquareDashedMousePointer = /* @__PURE__ */ createAnimatedIcon(SquareDashedMousePointerStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4, 6],
      run: [
        [0],
        [0.2, 0.5, -1.8],
        [0.46, 0.6, -1.6],
        [0.6, -0.2, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [7, 9],
      run: [
        [0],
        [0.14, -1.8, 0.5],
        [0.42, -1.6, 0.6],
        [0.56, 0.4, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [8],
      run: [
        [0],
        [0.26, 1.8, -0.5],
        [0.5, 1.7, -0.4],
        [0.64, -0.4, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.3, -0.7, 1.8],
        [0.54, -0.6, 1.7],
        [0.68, -0.2, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [14, 14],
      run: [
        [0],
        [0.2, 0.8, 0.8],
        [0.36, 1.2, 1.2],
        [0.46, -1.6, -1.6, -6],
        [0.54, -0.4, -0.4],
        [0.62, -1.2, -1.5, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SquareDashedMousePointer as SquareDashedMousePointerIcon };
