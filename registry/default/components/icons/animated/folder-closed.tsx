"use client";
// Generated from icons/motion/folder-closed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderClosed as FolderClosedStatic } from "@/registry/default/components/icons/folder-closed";

export const FolderClosed = /* @__PURE__ */ createAnimatedIcon(FolderClosedStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.2, 0, -1.7],
        [0.32, 0, -1.5],
        [0.48, 0, 2],
        [0.64, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 1.05],
        [0.34, 0, 0, 0, 1, 1.03],
        [0.5, 0, 0, 0, 1.04, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { FolderClosed as FolderClosedIcon };
