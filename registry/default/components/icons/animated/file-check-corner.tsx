"use client";
// Generated from icons/motion/file-check-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileCheckCorner as FileCheckCornerStatic } from "@/registry/default/components/icons/file-check-corner";

export const FileCheckCorner = /* @__PURE__ */ createAnimatedIcon(FileCheckCornerStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [14, 20],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.16],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [16, 22],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.15, 0.15, 0],
        [0.18, 0, 0, 0, 0.2],
        [0.3, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [17, 5],
      run: [
        [0],
        [0.26],
        [0.42, 0, 0, 0, 0.72],
        [0.62, 0, 0, 0, 1.08],
        [0.76, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      origin: [4, 22],
      run: [
        [0],
        [0.24],
        [0.42, 0, -1.1, -3],
        [0.64, 0, 0.2, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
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
      { d: "M20 18 16 22", opacity: "0" },
    ],
    [
      "path",
      { d: "M16 22 14 20", opacity: "0" },
    ],
  ],
});
export { FileCheckCorner as FileCheckCornerIcon };
