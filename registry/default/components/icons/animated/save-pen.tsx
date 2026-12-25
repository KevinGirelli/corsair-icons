"use client";
// Generated from icons/motion/save-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SavePen as SavePenStatic } from "@/registry/default/components/icons/save-pen";

export const SavePen = /* @__PURE__ */ createAnimatedIcon(SavePenStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [13, 22],
      run: [
        [0],
        [0.1, -0.707, 0.707],
        [0.18, 0.424, -0.424],
        [0.26, -0.707, 0.707],
        [0.34, 0.424, -0.424],
        [0.42, -0.707, 0.707],
        [0.62, 0.99, -0.99, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2, 3],
      origin: [3, 21],
      run: [
        [0],
        [0.1],
        [0.18, 0, 0, 0, 0.95],
        [0.26, 0, 0, 0, 0.99],
        [0.34, 0, 0, 0, 0.94],
        [0.42, 0, 0, 0, 0.98],
        [0.64, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["linear", "", "", "", "", "", 0.5],
    },
  ],
});
export { SavePen as SavePenIcon };
