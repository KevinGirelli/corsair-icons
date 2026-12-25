"use client";
// Generated from icons/motion/file-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileCog as FileCogStatic } from "@/registry/default/components/icons/file-cog";

export const FileCog = /* @__PURE__ */ createAnimatedIcon(FileCogStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 4, 5, 6, 7, 8, 9, 10, 11],
      origin: [7, 18],
      run: [
        [0, 0, 0, -135],
        [0.14, 0, 0, -84],
        [0.26, 0, 0, -90],
        [0.4, 0, 0, -39],
        [0.52, 0, 0, -45],
        [0.68, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1, 3],
      run: [
        [0],
        [0.14, 0.3, -1],
        [0.26, 0.3, -0.8],
        [0.4, 0.6, -1.8],
        [0.54, 0.6, -1.6],
        [0.68, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { FileCog as FileCogIcon };
