"use client";
// Generated from icons/motion/file-digit.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileDigit as FileDigitStatic } from "@/registry/default/components/icons/file-digit";

export const FileDigit = /* @__PURE__ */ createAnimatedIcon(FileDigitStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      run: [
        [0],
        [0.16, 0, 1.8, 0, 1, 1, 0],
        [0.22, 0, -1.2, 0, 1, 1, 0],
        [0.42, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3],
      run: [
        [0],
        [0.14],
        [0.3, 0, 1.8, 0, 1, 1, 0],
        [0.36, 0, -1.8, 0, 1, 1, 0],
        [0.56, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.16, 0.3, -1.1],
        [0.5, 0.3, -1],
        [0.66, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { FileDigit as FileDigitIcon };
