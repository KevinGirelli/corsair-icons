"use client";
// Generated from icons/motion/file-exclamation-point.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileExclamationPoint as FileExclamationPointStatic } from "@/registry/default/components/icons/file-exclamation-point";

export const FileExclamationPoint = /* @__PURE__ */ createAnimatedIcon(FileExclamationPointStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 14],
      run: [
        [0],
        [0.2, 0, -0.4, 0, 1, 0.45],
        [0.38, 0, 0, 0, 1, 1.4],
        [0.54, 0, 0, 0, 1, 1.34],
        [0.7, 0, 0, 0, 1, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.2, 0, -1],
        [0.38, 0, 0.7],
        [0.54, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.26],
        [0.36, 1.1],
        [0.47, -1.1],
        [0.58, 0.8],
        [0.7, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FileExclamationPoint as FileExclamationPointIcon };
