"use client";
// Generated from icons/motion/folder.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Folder as FolderStatic } from "@/registry/default/components/icons/folder";

export const Folder = /* @__PURE__ */ createAnimatedIcon(FolderStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.03, 0.88],
        [0.42, 0, 0, 0, 0.99, 1.03],
        [0.66],
        [0.8, 0, 0, 0, 1.02, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [16, 6],
      run: [
        [0, 0, 4, 0, 1, 1, 0],
        [0.16, 0, 3.6, 0, 1, 1, 0],
        [0.4, 0, -0.6],
        [0.5],
        [0.62, 0, -0.2],
        [0.8, 0, 3.8, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
  ],
  tone: [0],
  add: [
    [
      "path",
      { d: "M13.5 5.2v-2a1 1 0 0 1 1-1H18a1 1 0 0 1 1 1v2", opacity: "0" },
    ],
  ],
});
export { Folder as FolderIcon };
