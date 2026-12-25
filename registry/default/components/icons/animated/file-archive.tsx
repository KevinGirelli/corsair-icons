"use client";
// Generated from icons/motion/file-archive.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileArchive as FileArchiveStatic } from "@/registry/default/components/icons/file-archive";

export const FileArchive = /* @__PURE__ */ createAnimatedIcon(FileArchiveStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      run: [
        [0],
        [0.14, 1.3],
        [0.5, 1.2],
        [0.66, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.08],
        [0.24, -0.6, -0.9],
        [0.52, -0.6, -0.9],
        [0.7, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3, 5],
      run: [
        [0],
        [0.16],
        [0.34, 1],
        [0.54, 1],
        [0.74, -0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [8, 22],
      run: [
        [0],
        [0.08],
        [0.32, 0.2, 0, 0, 1.09, 1],
        [0.54, 0.2, 0, 0, 1.09, 1],
        [0.74, 0, 0, 0, 0.99, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileArchive as FileArchiveIcon };
