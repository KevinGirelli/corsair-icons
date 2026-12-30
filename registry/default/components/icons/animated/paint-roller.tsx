"use client";
// Generated from icons/motion/paint-roller.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PaintRoller as PaintRollerStatic } from "@/registry/default/components/icons/paint-roller";

export const PaintRoller = /* @__PURE__ */ createAnimatedIcon(PaintRollerStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [18, 5],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.96, 1],
        [0.22, 0, 0, 0, 1.02, 1],
        [0.34, 0, 0, 0, 0.94, 1],
        [0.49, 0, 0, 0, 0.9, 1.05],
        [0.64, 0, 0, 0, 1.05, 0.92],
        [0.82, 0, 0, 0, 0.99, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [10, 16],
      run: [
        [0],
        [0.11, 0, 0, -6],
        [0.22, 0, 0, 6],
        [0.34, 0, 0, -8],
        [0.49, 0, 0, 9],
        [0.64, 0, 0, -11],
        [0.82, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [10, 20],
      run: [
        [0],
        [0.11, -1],
        [0.22, 1.1],
        [0.34, -1.2],
        [0.49, 0.4, 0, 2],
        [0.64, 0, -1, -4],
        [0.82, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { PaintRoller as PaintRollerIcon };
