"use client";
// Generated from icons/motion/folder-lock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderLock as FolderLockStatic } from "@/registry/default/components/icons/folder-lock";

export const FolderLock = /* @__PURE__ */ createAnimatedIcon(FolderLockStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [18, 15],
      run: [
        [0],
        [0.14, 0, 1.3, 4],
        [0.28, 0, 0.1],
        [0.42, 0, 1.5, -4],
        [0.6, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [2, 20],
      run: [
        [0],
        [0.06],
        [0.2, 0, 0.7, 1],
        [0.34],
        [0.48, 0, 1.1, 1.5],
        [0.66, 0, -0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderLock as FolderLockIcon };
