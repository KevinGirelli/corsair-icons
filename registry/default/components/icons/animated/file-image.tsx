"use client";
// Generated from icons/motion/file-image.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileImage as FileImageStatic } from "@/registry/default/components/icons/file-image";

export const FileImage = /* @__PURE__ */ createAnimatedIcon(FileImageStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [20, 22],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.74],
        [0.4, 0, 0, 0, 1.08],
        [0.58, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18, -0.4, 1.1],
        [0.27, -0.4, 1],
        [0.46, -0.6, -1.2],
        [0.68, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.03, 0.92],
        [0.42, 0, 0, 0, 0.98, 1.03],
        [0.6, 0, 0, 0, 1.01, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FileImage as FileImageIcon };
