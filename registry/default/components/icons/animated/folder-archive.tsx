"use client";
// Generated from icons/motion/folder-archive.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderArchive as FolderArchiveStatic } from "@/registry/default/components/icons/folder-archive";

export const FolderArchive = /* @__PURE__ */ createAnimatedIcon(FolderArchiveStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      run: [
        [0],
        [0.2, 0, 1.2],
        [0.3, 0, 1.2],
        [0.46, 0, -1.3],
        [0.64, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.32],
        [0.48, 0, -1.2],
        [0.68, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.34],
        [0.52, 0, -1.1],
        [0.72, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderArchive as FolderArchiveIcon };
