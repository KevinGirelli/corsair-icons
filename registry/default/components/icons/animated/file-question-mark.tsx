"use client";
// Generated from icons/motion/file-question-mark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileQuestionMark as FileQuestionMarkStatic } from "@/registry/default/components/icons/file-question-mark";

export const FileQuestionMark = /* @__PURE__ */ createAnimatedIcon(FileQuestionMarkStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.22, -2.8],
        [0.5, 2.8],
        [0.7, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 13],
      run: [
        [0],
        [0.06],
        [0.28, -0.5, 0, -6],
        [0.56, 0.5, 0, 6],
        [0.76, 0, 0, -1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { FileQuestionMark as FileQuestionMarkIcon };
