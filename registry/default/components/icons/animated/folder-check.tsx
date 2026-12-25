"use client";
// Generated from icons/motion/folder-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderCheck as FolderCheckStatic } from "@/registry/default/components/icons/folder-check";

export const FolderCheck = /* @__PURE__ */ createAnimatedIcon(FolderCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [9, 13],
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
      parts: [2],
      origin: [11, 15],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.15, 0.15, 0],
        [0.18, 0, 0, 0, 0.2],
        [0.28, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.2],
        [0.38, 0, 0, 0, 1.04, 1.09],
        [0.52, 0, 0, 0, 1.04, 1.08],
        [0.7, 0, 0, 0, 0.99, 0.97],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M15 11 11 15", opacity: "0" },
    ],
    [
      "path",
      { d: "M11 15 9 13", opacity: "0" },
    ],
  ],
});
export { FolderCheck as FolderCheckIcon };
