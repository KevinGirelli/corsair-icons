"use client";
// Generated from icons/motion/file-type-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileTypeCorner as FileTypeCornerStatic } from "@/registry/default/components/icons/file-type-corner";

export const FileTypeCorner = /* @__PURE__ */ createAnimatedIcon(FileTypeCornerStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.2, 0, 2.6],
        [0.36, 0, 2.4],
        [0.52, 0, -1.1],
        [0.68, 0, -1],
        [0.82, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [4],
      origin: [7, 22],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.675],
        [0.36, 0, 0, 0, 1, 0.7],
        [0.52, 0, 0, 0, 1, 1.137],
        [0.68, 0, 0, 0, 1, 1.125],
        [0.82, 0, 0, 0, 1, 0.963],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.38],
        [0.54, 0.3, -1.3],
        [0.68, 0.3, -1.2],
        [0.82, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { FileTypeCorner as FileTypeCornerIcon };
