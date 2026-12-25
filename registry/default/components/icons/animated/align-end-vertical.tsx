"use client";
// Generated from icons/motion/align-end-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignEndVertical as AlignEndVerticalStatic } from "@/registry/default/components/icons/align-end-vertical";

export const AlignEndVertical = /* @__PURE__ */ createAnimatedIcon(AlignEndVerticalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.13, -2.6],
        [0.22, -2.6],
        [0.34, 0.8],
        [0.46],
        [0.72],
        [0.8, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.32],
        [0.46, -3.6],
        [0.56, -3.6],
        [0.7, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.31],
        [0.39, 1.1],
        [0.52],
        [0.67],
        [0.75, 1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { AlignEndVertical as AlignEndVerticalIcon };
