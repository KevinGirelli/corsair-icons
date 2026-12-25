"use client";
// Generated from icons/motion/file-code-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileCodeCorner as FileCodeCornerStatic } from "@/registry/default/components/icons/file-code-corner";

export const FileCodeCorner = /* @__PURE__ */ createAnimatedIcon(FileCodeCornerStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [7, 19],
      run: [
        [0, 0, 0, -180],
        [0.16, 0, 0, -194],
        [0.5, 0, 0, 12],
        [0.68, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.06],
        [0.28, 1.1, -1.1],
        [0.44, 1, -1],
        [0.66, -0.2, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileCodeCorner as FileCodeCornerIcon };
