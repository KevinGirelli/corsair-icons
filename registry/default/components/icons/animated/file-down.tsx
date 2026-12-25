"use client";
// Generated from icons/motion/file-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileDown as FileDownStatic } from "@/registry/default/components/icons/file-down";

export const FileDown = /* @__PURE__ */ createAnimatedIcon(FileDownStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      run: [
        [0],
        [0.18, 0, 1],
        [0.36, 0, 1],
        [0.5, 0, 2],
        [0.66, 0, 2],
        [0.84, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0.2, 0, 1, 1.033],
        [0.3, 0, -1, 0, 1, 0.9],
        [0.44, 0, 0.2, 0, 1, 1.033],
        [0.64, 0, -0.2, 0, 1, 0.967],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 18],
      run: [
        [0],
        [0.14, 0, 0.4, 0, 0.92, 1],
        [0.3, 0, -1.6, 0, 1.06, 1],
        [0.44, 0, 0.4, 0, 0.92, 1],
        [0.64, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FileDown as FileDownIcon };
