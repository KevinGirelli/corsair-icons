"use client";
// Generated from icons/motion/file-braces-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileBracesCorner as FileBracesCornerStatic } from "@/registry/default/components/icons/file-braces-corner";

export const FileBracesCorner = /* @__PURE__ */ createAnimatedIcon(FileBracesCornerStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.14, 0, 1.1],
        [0.3, 0, -0.7],
        [0.46, 0, 0.9],
        [0.62, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.14, 0, -1.2],
        [0.3, 0, 1.1],
        [0.46, 0, -0.9],
        [0.62, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.18, 0.3, -1.1],
        [0.32, 0, 0.1],
        [0.48, 0.3, -0.9],
        [0.64, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FileBracesCorner as FileBracesCornerIcon };
