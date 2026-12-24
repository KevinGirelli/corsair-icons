"use client";
// Generated from icons/motion/badge-question-mark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeQuestionMark as BadgeQuestionMarkStatic } from "@/registry/default/components/icons/badge-question-mark";

export const BadgeQuestionMark = /* @__PURE__ */ createAnimatedIcon(BadgeQuestionMarkStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 18],
      run: [
        [0],
        [0.09],
        [0.2, 0, -1.8],
        [0.32, 0, 0, 0, 1.25, 0.78],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [11.92, 13],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.28, 0, 0, 80, 0.15, 0.15, 0],
        [0.31, 0, 0, 70, 0.22],
        [0.56, 0, 0, -9, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.3],
        [0.5, 0, 0, -9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BadgeQuestionMark as BadgeQuestionMarkIcon };
