"use client";
// Generated from icons/motion/folder-bookmark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderBookmark as FolderBookmarkStatic } from "@/registry/default/components/icons/folder-bookmark";

export const FolderBookmark = /* @__PURE__ */ createAnimatedIcon(FolderBookmarkStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [15, 5],
      run: [
        [0],
        [0.22, 1.2, 0, 0, 1, 0.86],
        [0.42, 0, 0, 0, 1, 0.82],
        [0.54, 0, 0, 0, 1, 1.2],
        [0.7, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.46],
        [0.58, 0, 1],
        [0.74, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderBookmark as FolderBookmarkIcon };
