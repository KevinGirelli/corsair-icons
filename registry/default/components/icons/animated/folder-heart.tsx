"use client";
// Generated from icons/motion/folder-heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderHeart as FolderHeartStatic } from "@/registry/default/components/icons/folder-heart";

export const FolderHeart = /* @__PURE__ */ createAnimatedIcon(FolderHeartStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [18, 22],
      run: [
        [0],
        [0.16, 0, 0, 9],
        [0.34, 0, 0, -7],
        [0.52, 0, 0, 7],
        [0.68, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [4, 20],
      run: [
        [0],
        [0.16, -1.1, 0, -2],
        [0.34, 0, 0, 1],
        [0.52, -0.9, 0, -1.5],
        [0.68, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FolderHeart as FolderHeartIcon };
