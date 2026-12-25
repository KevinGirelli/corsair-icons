"use client";
// Generated from icons/motion/folder-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderCog as FolderCogStatic } from "@/registry/default/components/icons/folder-cog";

export const FolderCog = /* @__PURE__ */ createAnimatedIcon(FolderCogStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8],
      origin: [18, 18],
      run: [
        [0, 0, 0, -90],
        [0.2, 0, 0, -108],
        [0.54, 0, 0, 9],
        [0.72, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2, 0.6],
        [0.5, -1.1],
        [0.7, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FolderCog as FolderCogIcon };
