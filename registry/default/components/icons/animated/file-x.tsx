"use client";
// Generated from icons/motion/file-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileX as FileXStatic } from "@/registry/default/components/icons/file-x";

export const FileX = /* @__PURE__ */ createAnimatedIcon(FileXStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.2, -2.6, 0, -3],
        [0.36, -2.6, 0, -3],
        [0.58, 0.7, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 15],
      run: [
        [0],
        [0.12, 1.4, 0, 6],
        [0.28, -0.9, 0, -4],
        [0.46, -1.2, 0, -5],
        [0.66, 0.6, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FileX as FileXIcon };
