"use client";
// Generated from icons/motion/file-pen-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FilePenLine as FilePenLineStatic } from "@/registry/default/components/icons/file-pen-line";

export const FilePenLine = /* @__PURE__ */ createAnimatedIcon(FilePenLineStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [13, 18],
      run: [
        [0],
        [0.14, -0.3, 0, 3],
        [0.32, 1.2, -0.3, -5],
        [0.48, -0.3, 0, 2],
        [0.66, 0.8, -0.2, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [8, 18],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.4, 1],
        [0.32, 0, 0, 0, 1.4, 1],
        [0.48, 0, 0, 0, 0.5, 1],
        [0.66, 0, 0, 0, 1.3, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.18],
        [0.36, -1.1],
        [0.52, 0.2],
        [0.7, -0.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FilePenLine as FilePenLineIcon };
