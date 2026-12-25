"use client";
// Generated from icons/motion/pen-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PenLine as PenLineStatic } from "@/registry/default/components/icons/pen-line";

export const PenLine = /* @__PURE__ */ createAnimatedIcon(PenLineStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 22],
      run: [
        [0],
        [0.14, -0.707, 0.707],
        [0.3, 1.414, -1.414, -5],
        [0.4, -0.424, 0.424],
        [0.5, 1.414, -1.414, -5],
        [0.64, -0.99, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [13, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.12, 1, 0.4],
        [0.22, 0, 0, 0, 0.45, 1, 0.4],
        [0.56, 0, 0, 0, 0.45, 1, 0.4],
        [0.72, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { PenLine as PenLineIcon };
