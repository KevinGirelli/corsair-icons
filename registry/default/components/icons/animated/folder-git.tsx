"use client";
// Generated from icons/motion/folder-git.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderGit as FolderGitStatic } from "@/registry/default/components/icons/folder-git";

export const FolderGit = /* @__PURE__ */ createAnimatedIcon(FolderGitStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, -1.5],
        [0.44, 1.7],
        [0.64, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [6, 13],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.7, 1],
        [0.44, 0, 0, 0, 1.34, 1],
        [0.64, 0, 0, 0, 0.92, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [18, 13],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.3, 1],
        [0.44, 0, 0, 0, 0.66, 1],
        [0.64, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.3],
        [0.5, 1],
        [0.7, -0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderGit as FolderGitIcon };
