"use client";
// Generated from icons/motion/file-code.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileCode as FileCodeStatic } from "@/registry/default/components/icons/file-code";

export const FileCode = /* @__PURE__ */ createAnimatedIcon(FileCodeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [12, 15],
      run: [
        [0],
        [0.22, 0, 0, 0, 1, 0.3],
        [0.42, 0, 0, 0, 1, 0.25],
        [0.54, 0, 0, 0, 1, 1.2],
        [0.7, 0, 0, 0, 1, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.3, 0, 0, 5],
        [0.42, 0, 0, 5],
        [0.56, 0, -1.1, -1.5],
        [0.72, 0, 0.2, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FileCode as FileCodeIcon };
