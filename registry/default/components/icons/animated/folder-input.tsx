"use client";
// Generated from icons/motion/folder-input.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderInput as FolderInputStatic } from "@/registry/default/components/icons/folder-input";

export const FolderInput = /* @__PURE__ */ createAnimatedIcon(FolderInputStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 13],
      run: [
        [0],
        [0.2, -2, 0, 0, 0.96, 1],
        [0.4, 3, 0, 0, 1.2, 1],
        [0.62, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 13],
      run: [
        [0],
        [0.2, -2.4, 0, 0, 1, 1.06],
        [0.4, 5, 0, 0, 1, 0.9],
        [0.62, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.3],
        [0.46, 1.4],
        [0.68, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderInput as FolderInputIcon };
