"use client";
// Generated from icons/motion/folder-key.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderKey as FolderKeyStatic } from "@/registry/default/components/icons/folder-key";

export const FolderKey = /* @__PURE__ */ createAnimatedIcon(FolderKeyStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [19, 20],
      run: [
        [0],
        [0.16, 0, 0, -13],
        [0.32, 0, 0, 8],
        [0.46, 0, 0, -8],
        [0.62, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.42],
        [0.56, 0, -1.5],
        [0.7, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { FolderKey as FolderKeyIcon };
