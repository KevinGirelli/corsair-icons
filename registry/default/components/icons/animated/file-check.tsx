"use client";
// Generated from icons/motion/file-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileCheck as FileCheckStatic } from "@/registry/default/components/icons/file-check";

export const FileCheck = /* @__PURE__ */ createAnimatedIcon(FileCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.2, 0, -0.6, -2.5],
        [0.38, 0, -0.4, -1.5],
        [0.54, 0, 0, 1.5, 1.05, 0.92],
        [1],
      ],
      easing: ["", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [3],
      origin: [9, 15],
      run: [
        [0],
        [0.1],
        [0.17, 0, 0, 0, 0, 0, 0],
        [0.27, 0, 0, 0, 0, 0, 0],
        [0.29, 0, 0, 0, 0.2],
        [0.37],
        [1],
      ],
      easing: ["linear", "", "", "linear", "linear", ""],
    },
    {
      parts: [4],
      origin: [11, 17],
      run: [
        [0],
        [0.12, 0, 0, 0, 0, 0, 0],
        [0.36, 0, 0, 0, 0, 0, 0],
        [0.38, 0, 0, 0, 0.15],
        [0.54, 0, 0, 0, 1.25],
        [1],
      ],
      easing: ["linear", "", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "m9 15 2 2", opacity: "0" },
    ],
    [
      "path",
      { d: "m11 17 4-4", opacity: "0" },
    ],
  ],
});
export { FileCheck as FileCheckIcon };
