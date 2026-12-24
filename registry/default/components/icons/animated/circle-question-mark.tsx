"use client";
// Generated from icons/motion/circle-question-mark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleQuestionMark as CircleQuestionMarkStatic } from "@/registry/default/components/icons/circle-question-mark";

export const CircleQuestionMark = /* @__PURE__ */ createAnimatedIcon(CircleQuestionMarkStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 17],
      run: [
        [0],
        [0.18, 0, 0, -13],
        [0.36, 0, 0, -13],
        [0.56, 0, 0, 11],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.2, 1.1],
        [0.38, 1.1],
        [0.58, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { CircleQuestionMark as CircleQuestionMarkIcon };
