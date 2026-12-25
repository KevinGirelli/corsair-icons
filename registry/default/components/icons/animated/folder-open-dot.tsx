"use client";
// Generated from icons/motion/folder-open-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderOpenDot as FolderOpenDotStatic } from "@/registry/default/components/icons/folder-open-dot";

export const FolderOpenDot = /* @__PURE__ */ createAnimatedIcon(FolderOpenDotStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.16, -1, 0, -4],
        [0.42, 1, 0, 4],
        [0.64, -0.3, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.06],
        [0.26, -3, 0.6],
        [0.52, 2.8, 0.6],
        [0.72, -0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { FolderOpenDot as FolderOpenDotIcon };
