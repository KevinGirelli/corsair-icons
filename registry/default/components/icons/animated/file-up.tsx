"use client";
// Generated from icons/motion/file-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileUp as FileUpStatic } from "@/registry/default/components/icons/file-up";

export const FileUp = /* @__PURE__ */ createAnimatedIcon(FileUpStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0.6],
        [0.3, 0, -2],
        [0.46, 1, -1.5, 4],
        [0.62, -0.8, -0.8, -3],
        [0.78, 0.3, -0.2, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 18],
      run: [
        [0],
        [0.14, 0, 0.3, 0, 1, 0.783],
        [0.3, 0, -1.6, 0, 1, 0.967],
        [0.5, 0, 0.2, 0, 1, 0.983],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 1.6, 0, 1.08, 1],
        [0.3, 0, -1.4, 0, 0.9, 1],
        [0.5, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FileUp as FileUpIcon };
