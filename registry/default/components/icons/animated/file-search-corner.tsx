"use client";
// Generated from icons/motion/file-search-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileSearchCorner as FileSearchCornerStatic } from "@/registry/default/components/icons/file-search-corner";

export const FileSearchCorner = /* @__PURE__ */ createAnimatedIcon(FileSearchCornerStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.24, -2.3, -2.3],
        [0.46, -2.1, -2.1],
        [0.62, 0.3, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.24, -1.3, -1.3],
        [0.46, -1.1, -1.1],
        [0.62, 0.3, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.5],
        [0.64, -1.1, -0.6],
        [0.8, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FileSearchCorner as FileSearchCornerIcon };
