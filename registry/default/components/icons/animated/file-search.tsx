"use client";
// Generated from icons/motion/file-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileSearch as FileSearchStatic } from "@/registry/default/components/icons/file-search";

export const FileSearch = /* @__PURE__ */ createAnimatedIcon(FileSearchStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [11.5, 14.5],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.76],
        [0.38, -0.3, -0.2, 0, 1.12],
        [0.56, 0, 0, 0, 0.9],
        [0.72, 0, 0, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.08],
        [0.38, 0, 0, 0, 0.94],
        [0.56, 0, 0, 0, 1.03],
        [0.72, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FileSearch as FileSearchIcon };
