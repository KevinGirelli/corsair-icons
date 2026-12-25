"use client";
// Generated from icons/motion/file-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FilePen as FilePenStatic } from "@/registry/default/components/icons/file-pen";

export const FilePen = /* @__PURE__ */ createAnimatedIcon(FilePenStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.16, 1.3, -0.8],
        [0.32, -0.8, 0.3],
        [0.48, 1.1, -0.7],
        [0.66, -0.4, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [4, 22],
      run: [
        [0],
        [0.16, 0, 0, 6],
        [0.32, 0, 0, -3.5],
        [0.48, 0, 0, 5],
        [0.66, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FilePen as FilePenIcon };
