"use client";
// Generated from icons/motion/file-type.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileType as FileTypeStatic } from "@/registry/default/components/icons/file-type";

export const FileType = /* @__PURE__ */ createAnimatedIcon(FileTypeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 13],
        [0.38, 0, 0, -11],
        [0.56, 0, 0, 7],
        [0.72, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.04],
        [0.22, -1, 0, -3],
        [0.42, 0.8, 0, 3],
        [0.6, -0.3, 0, -1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileType as FileTypeIcon };
