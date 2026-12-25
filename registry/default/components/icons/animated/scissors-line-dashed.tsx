"use client";
// Generated from icons/motion/scissors-line-dashed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScissorsLineDashed as ScissorsLineDashedStatic } from "@/registry/default/components/icons/scissors-line-dashed";

export const ScissorsLineDashed = /* @__PURE__ */ createAnimatedIcon(ScissorsLineDashedStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [8, 12],
      run: [
        [0],
        [0.14, 0, 0, -14],
        [0.28, 0, 0, 8],
        [0.42, 0, 0, -14],
        [0.58, 0, 0, 8],
        [0.74, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 4],
      origin: [8, 12],
      run: [
        [0],
        [0.14, 0, 0, 14],
        [0.28, 0, 0, -8],
        [0.42, 0, 0, 14],
        [0.58, 0, 0, -8],
        [0.74, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.2, -2.2],
        [0.21, -2.2, 0, 0, 1, 1, 0],
        [0.28, 8, 0, 0, 1, 1, 0],
        [0.38, 6],
        [0.42, 6],
        [0.62],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [6],
      run: [
        [0],
        [0.16],
        [0.34, -6],
        [0.49, -8.2],
        [0.5, -8.2, 0, 0, 1, 1, 0],
        [0.58, 2, 0, 0, 1, 1, 0],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)"],
    },
  ],
});
export { ScissorsLineDashed as ScissorsLineDashedIcon };
