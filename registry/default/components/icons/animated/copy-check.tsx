"use client";
// Generated from icons/motion/copy-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CopyCheck as CopyCheckStatic } from "@/registry/default/components/icons/copy-check";

export const CopyCheck = /* @__PURE__ */ createAnimatedIcon(CopyCheckStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [15, 22],
      run: [
        [0],
        [0.16, 0, -1.6, 6],
        [0.28, 0, 0.9, 3],
        [0.4, 0, -1.2, 3],
        [0.51, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      origin: [9, 16],
      run: [
        [0],
        [0.16, 0, -1.6, -6],
        [0.28, 0, 0.9, -3],
        [0.4, 0, -1.2, -3],
        [0.51, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [15, 22],
      run: [
        [0],
        [0.16, 0, -1.6, 6],
        [0.28, 0, 0.9, 3],
        [0.4, 0, -1.2, 3],
        [0.51, 0, 0.9],
        [0.7, 0, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CopyCheck as CopyCheckIcon };
