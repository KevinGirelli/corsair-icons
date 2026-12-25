"use client";
// Generated from icons/motion/file-symlink.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileSymlink as FileSymlinkStatic } from "@/registry/default/components/icons/file-symlink";

export const FileSymlink = /* @__PURE__ */ createAnimatedIcon(FileSymlinkStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.04, 0.92],
        [0.36, 1, -1.7, 3],
        [0.52, 1.6, 0, 0, 1.03, 0.95],
        [0.64, 1.6],
        [0.82, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [13, 15],
      run: [
        [0],
        [0.18, -0.5, 0, 0, 1, 1.1],
        [0.36, 0.5, 0, 0, 1, 0.86],
        [0.56, -0.3, 0, 0, 1, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FileSymlink as FileSymlinkIcon };
