"use client";
// Generated from icons/motion/square-radical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareRadical as SquareRadicalStatic } from "@/registry/default/components/icons/square-radical";

export const SquareRadical = /* @__PURE__ */ createAnimatedIcon(SquareRadicalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11, 17],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.08],
        [0.25, 0, 0, 0, 1, 0.95],
        [0.4, 0, -0.8, 0, 1, 1.14],
        [0.5, 0, -0.4, 0, 1, 1.06],
        [0.64, -1, -1, 12, 1, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.26],
        [0.4, 0, -1.4],
        [0.5, 0, -1.1],
        [0.64, 0, 0.7],
        [0.78, 0, -0.3],
        [1],
      ],
      easing: ["linear", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { SquareRadical as SquareRadicalIcon };
