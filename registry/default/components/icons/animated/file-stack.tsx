"use client";
// Generated from icons/motion/file-stack.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileStack as FileStackStatic } from "@/registry/default/components/icons/file-stack";

export const FileStack = /* @__PURE__ */ createAnimatedIcon(FileStackStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.238, 0.5, -1.2],
        [0.476, -0.2, 0.3],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.12],
        [0.358, 0.5, -1.2],
        [0.596, -0.2, 0.3],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.24],
        [0.478, 0.5, -1.2],
        [0.716, -0.2, 0.3],
        [0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FileStack as FileStackIcon };
