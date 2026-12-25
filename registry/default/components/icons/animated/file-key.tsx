"use client";
// Generated from icons/motion/file-key.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileKey as FileKeyStatic } from "@/registry/default/components/icons/file-key";

export const FileKey = /* @__PURE__ */ createAnimatedIcon(FileKeyStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 4],
      origin: [4, 20],
      run: [
        [0],
        [0.16, 0, 1.3],
        [0.3, 0, -0.6],
        [0.42, 0, -0.6, 0, 0.82, 1],
        [0.54, 0, -0.6],
        [0.72, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [4, 20],
      run: [
        [0],
        [0.16, 0, 1.3],
        [0.3, 0, -0.6],
        [0.42, 0, -0.6, 0, 0.1, 1],
        [0.54, 0, -0.6],
        [0.72, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 3],
      origin: [20, 22],
      run: [
        [0],
        [0.46],
        [0.62, 0, -1, 4],
        [0.78, 0, 0, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FileKey as FileKeyIcon };
