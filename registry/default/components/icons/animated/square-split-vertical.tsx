"use client";
// Generated from icons/motion/square-split-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareSplitVertical as SquareSplitVerticalStatic } from "@/registry/default/components/icons/square-split-vertical";

export const SquareSplitVertical = /* @__PURE__ */ createAnimatedIcon(SquareSplitVerticalStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 8],
      run: [
        [0],
        [0.14, -0.8, -0.7, -6],
        [0.32, 0.8, -0.7, 6],
        [0.48, 0, 0.6],
        [0.62, 0, -2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 16],
      run: [
        [0],
        [0.17, -0.8, 0.7, 6],
        [0.35, 0.8, 0.7, -6],
        [0.5, 0, -0.6],
        [0.65, 0, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.4],
        [0.52, 0, 0, 0, 0.84, 1],
        [0.67, 0, 0, 0, 1.05, 1],
        [1],
      ],
      easing: ["linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SquareSplitVertical as SquareSplitVerticalIcon };
