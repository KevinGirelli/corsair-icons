"use client";
// Generated from icons/motion/file-input.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileInput as FileInputStatic } from "@/registry/default/components/icons/file-input";

export const FileInput = /* @__PURE__ */ createAnimatedIcon(FileInputStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      run: [
        [0],
        [0.1, -0.8],
        [0.3, 3, 0, 0, 1, 1, 0],
        [0.42, -3, 0, 0, 1, 1, 0],
        [0.62, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.18],
        [0.36, 0, 0, 0, 1.09, 0.97],
        [0.56, 0, 0, 0, 0.97, 1.01],
        [0.72, 0, 0, 0, 1.02, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileInput as FileInputIcon };
