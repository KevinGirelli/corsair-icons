"use client";
// Generated from icons/motion/file-x-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileXCorner as FileXCornerStatic } from "@/registry/default/components/icons/file-x-corner";

export const FileXCorner = /* @__PURE__ */ createAnimatedIcon(FileXCornerStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [15, 17],
      run: [
        [0],
        [0.14, 0, 0, -14],
        [0.26, 0, 0, 3],
        [0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [3],
      origin: [20, 17],
      run: [
        [0],
        [0.28],
        [0.42, 0, 0, 10],
        [0.54, 0, 0, -3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.22],
        [0.34, -0.6, -1.2],
        [0.44],
        [0.5],
        [0.62, -0.6, -1.3],
        [0.76, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { FileXCorner as FileXCornerIcon };
