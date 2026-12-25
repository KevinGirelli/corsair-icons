"use client";
// Generated from icons/motion/archive-restore.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArchiveRestore as ArchiveRestoreStatic } from "@/registry/default/components/icons/archive-restore";

export const ArchiveRestore = /* @__PURE__ */ createAnimatedIcon(ArchiveRestoreStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      run: [
        [0],
        [0.18, 0, 1.5],
        [0.36, 0, -1.6],
        [0.56, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [2, 8],
      run: [
        [0],
        [0.22],
        [0.36, 0, 0, -6],
        [0.46, 0, 0, -5],
        [0.6, 0, 0, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { ArchiveRestore as ArchiveRestoreIcon };
