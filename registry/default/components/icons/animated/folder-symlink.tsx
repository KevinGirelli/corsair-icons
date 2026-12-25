"use client";
// Generated from icons/motion/folder-symlink.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderSymlink as FolderSymlinkStatic } from "@/registry/default/components/icons/folder-symlink";

export const FolderSymlink = /* @__PURE__ */ createAnimatedIcon(FolderSymlinkStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [11, 13],
      run: [
        [0],
        [0.22, -0.9, 0, 0, 1, 1.1],
        [0.42, 0.72, 0, 0, 1, 0.9],
        [0.6, -0.27],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [2, 13],
      run: [
        [0],
        [0.22, 0, 0, 0, 0.9, 1],
        [0.42, 0, 0, 0, 1.08, 1],
        [0.6, 0, 0, 0, 0.97, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      run: [
        [0],
        [0.22, -0.6],
        [0.42, 1],
        [0.6, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FolderSymlink as FolderSymlinkIcon };
