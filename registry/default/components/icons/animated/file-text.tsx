"use client";
// Generated from icons/motion/file-text.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileText as FileTextStatic } from "@/registry/default/components/icons/file-text";

export const FileText = /* @__PURE__ */ createAnimatedIcon(FileTextStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      run: [
        [0],
        [0.12, 0, 1.8],
        [0.34, 0, 1.8],
        [0.4, 0, 0.9],
        [0.54, 0, 0.9],
        [0.6, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [8, 12],
      run: [
        [0],
        [0.028, 0, 0, 0, 1, 1, 0],
        [0.1344, 0, 0, 0, 0.1, 1, 0],
        [0.1456, 0, 0, 0, 0.16, 1],
        [0.28, 0, 0, 0, 1.05, 1],
        [0.56],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [8, 12],
      run: [
        [0],
        [0.2],
        [0.228, 0, 0, 0, 1, 1, 0],
        [0.3344, 0, 0, 0, 0.1, 1, 0],
        [0.3456, 0, 0, 0, 0.16, 1],
        [0.48, 0, 0, 0, 1.05, 1],
        [0.76],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [8, 12],
      run: [
        [0],
        [0.4],
        [0.428, 0, 0, 0, 1, 1, 0],
        [0.5344, 0, 0, 0, 0.1, 1, 0],
        [0.5456, 0, 0, 0, 0.16, 1],
        [0.68, 0, 0, 0, 1.05, 1],
        [0.96],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { FileText as FileTextIcon };
