"use client";
// Generated from icons/motion/file-minus-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileMinusCorner as FileMinusCornerStatic } from "@/registry/default/components/icons/file-minus-corner";

export const FileMinusCorner = /* @__PURE__ */ createAnimatedIcon(FileMinusCornerStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [20, 18],
      run: [
        [0],
        [0.26, 0, 0, 0, 1.6, 1],
        [0.38, 0, 0, 0, 1.6, 1],
        [0.5, 0, 0, 0, 0.6, 1],
        [0.66, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.38],
        [0.52, 1.4],
        [0.7, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FileMinusCorner as FileMinusCornerIcon };
