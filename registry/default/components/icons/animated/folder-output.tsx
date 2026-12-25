"use client";
// Generated from icons/motion/folder-output.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderOutput as FolderOutputStatic } from "@/registry/default/components/icons/folder-output";

export const FolderOutput = /* @__PURE__ */ createAnimatedIcon(FolderOutputStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.22, 4, 0, 0, 0.96, 1],
        [0.44, -3, 0, 0, 0.94, 1],
        [0.64, 0.4, 0, 0, 1.01, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [2, 13],
      run: [
        [0],
        [0.22, 4.4, 0, 0, 1, 1.06],
        [0.44, -2.4, 0, 0, 1, 0.82],
        [0.64, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.55],
        [0.68, 0, 0, 0, 1.02, 0.91],
        [0.82, 0, 0, 0, 1, 1.02],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderOutput as FolderOutputIcon };
