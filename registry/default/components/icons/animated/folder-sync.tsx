"use client";
// Generated from icons/motion/folder-sync.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderSync as FolderSyncStatic } from "@/registry/default/components/icons/folder-sync";

export const FolderSync = /* @__PURE__ */ createAnimatedIcon(FolderSyncStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4],
      origin: [17, 16],
      run: [
        [0],
        [0.2, 0, 0, -18],
        [0.46, 0.3, 0.5, 16],
        [0.64, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.28],
        [0.48, -1.4],
        [0.68, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderSync as FolderSyncIcon };
