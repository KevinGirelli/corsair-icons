"use client";
// Generated from icons/motion/file-output.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileOutput as FileOutputStatic } from "@/registry/default/components/icons/file-output";

export const FileOutput = /* @__PURE__ */ createAnimatedIcon(FileOutputStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      run: [
        [0],
        [0.24, 1.2],
        [0.36, 1.2],
        [0.5, -1.7],
        [0.68, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.07, 1.02],
        [0.36, 0, 0, 0, 1.08, 1.02],
        [0.52, 1.4, 0, 0, 0.96, 1],
        [0.7, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FileOutput as FileOutputIcon };
