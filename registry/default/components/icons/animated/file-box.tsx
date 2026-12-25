"use client";
// Generated from icons/motion/file-box.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileBox as FileBoxStatic } from "@/registry/default/components/icons/file-box";

export const FileBox = /* @__PURE__ */ createAnimatedIcon(FileBoxStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.16, 0, -1.1],
        [0.3, 0, -0.2],
        [0.46, 0, -1.9],
        [0.58, 0, -1.7],
        [0.72, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2, 3, 4],
      origin: [7, 22],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.97, 1.05],
        [0.3, 0, 0, 0, 1.02, 0.98],
        [0.48, 0, -1.1, 0, 0.97, 1.03],
        [0.58, 0, -1],
        [0.7, 0, 0, 0, 1.05, 0.91],
        [0.84, 0, 0, 0, 0.99, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { FileBox as FileBoxIcon };
