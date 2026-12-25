"use client";
// Generated from icons/motion/file-braces.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileBraces as FileBracesStatic } from "@/registry/default/components/icons/file-braces";

export const FileBraces = /* @__PURE__ */ createAnimatedIcon(FileBracesStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.24, -1.1],
        [0.4, -1.1],
        [0.56, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.24, 1.1],
        [0.4, 1.1],
        [0.56, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.26, 0, 0, 0, 1.11, 0.96],
        [0.4, 0, 0, 0, 1.11, 0.96],
        [0.58, 0, 0, 0, 0.97, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { FileBraces as FileBracesIcon };
