"use client";
// Generated from icons/motion/file-plus-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FilePlusCorner as FilePlusCornerStatic } from "@/registry/default/components/icons/file-plus-corner";

export const FilePlusCorner = /* @__PURE__ */ createAnimatedIcon(FilePlusCornerStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [17, 19],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.72],
        [0.26, 0, 0, 0, 1.1],
        [0.42, 0, 0, 0, 0.75],
        [0.56, 0, 0, 0, 1.1],
        [0.74, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.14],
        [0.28, -0.8, -1],
        [0.44, -0.8, -0.9],
        [0.58, -1.2, -1.8],
        [0.74, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { FilePlusCorner as FilePlusCornerIcon };
