"use client";
// Generated from icons/motion/folder-clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderClock as FolderClockStatic } from "@/registry/default/components/icons/folder-clock";

export const FolderClock = /* @__PURE__ */ createAnimatedIcon(FolderClockStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [16, 16.2],
      run: [
        [0, 0, 0, -360],
        [0.12, 0.6, 0.9, -240],
        [0.26, 0, 0, -240],
        [0.38, 0.6, 0.9, -120],
        [0.52, 0, 0, -120],
        [0.64, 0.6, 0.9, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.12, 0.6, 0.9],
        [0.26],
        [0.38, 0.6, 0.9],
        [0.52],
        [0.64, 0.6, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { FolderClock as FolderClockIcon };
