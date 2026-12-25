"use client";
// Generated from icons/motion/folder-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderDown as FolderDownStatic } from "@/registry/default/components/icons/folder-down";

export const FolderDown = /* @__PURE__ */ createAnimatedIcon(FolderDownStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.2, 0, -0.7, 0, 1, 0.8],
        [0.36, 0, 0.9, 0, 1, 0.967],
        [0.5, 0, 1.6, 0, 1, 1.017],
        [0.7, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 16],
      run: [
        [0],
        [0.2, 0, -1.9, 0, 1.08, 1],
        [0.36, 0, 0.7, 0, 0.95, 1],
        [0.5, 0, 1.7, 0, 0.92, 1],
        [0.7, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.32],
        [0.48, 0, 1.5],
        [0.7, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderDown as FolderDownIcon };
