"use client";
// Generated from icons/motion/file-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FilePlus as FilePlusStatic } from "@/registry/default/components/icons/file-plus";

export const FilePlus = /* @__PURE__ */ createAnimatedIcon(FilePlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 15],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.35, 1],
        [0.42, 0, -0.6, 0, 0.6, 1],
        [0.62, 0, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 15],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.6],
        [0.42, 0, -0.6, 0, 1, 1.15],
        [0.62, 0, 0, 0, 1, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.05, 0.91],
        [0.42, 0, 0, 0, 0.96, 1.05],
        [0.62, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FilePlus as FilePlusIcon };
