"use client";
// Generated from icons/motion/folder-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderDot as FolderDotStatic } from "@/registry/default/components/icons/folder-dot";

export const FolderDot = /* @__PURE__ */ createAnimatedIcon(FolderDotStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.2, 0, 2.8],
        [0.26, 0, 2.9, 0, 1.15, 0.85],
        [0.48, 0, -2.3],
        [0.7, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.18],
        [0.3, 0, 1.1],
        [0.5, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderDot as FolderDotIcon };
