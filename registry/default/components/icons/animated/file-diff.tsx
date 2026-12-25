"use client";
// Generated from icons/motion/file-diff.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileDiff as FileDiffStatic } from "@/registry/default/components/icons/file-diff";

export const FileDiff = /* @__PURE__ */ createAnimatedIcon(FileDiffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 12.5],
      run: [
        [0],
        [0.2, -0.4, 0, 0, 0.62],
        [0.44, 0.5, 0, 0, 1.14],
        [0.66, 0, 0, 0, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 17],
      run: [
        [0],
        [0.2, -0.5, 0, 0, 1.22, 1],
        [0.44, 0.4, 0.3, 0, 0.45, 1],
        [0.66, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.2, -1, 0, -2],
        [0.44, 1, 0, 2],
        [0.66, -0.3, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileDiff as FileDiffIcon };
