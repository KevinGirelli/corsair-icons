"use client";
// Generated from icons/motion/folder-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderPen as FolderPenStatic } from "@/registry/default/components/icons/folder-pen";

export const FolderPen = /* @__PURE__ */ createAnimatedIcon(FolderPenStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 20],
      run: [
        [0],
        [0.2, 1.4, -0.6],
        [0.32, -0.3, 0.3],
        [0.42, -0.3, 0.3, 5],
        [0.54, 0, 0, -4],
        [0.68, 0, 0, 2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.28],
        [0.4, -0.8, 0.9],
        [0.6, 0.2, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderPen as FolderPenIcon };
