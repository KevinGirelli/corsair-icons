"use client";
// Generated from icons/motion/file.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { File as FileStatic } from "@/registry/default/components/icons/file";

export const File = /* @__PURE__ */ createAnimatedIcon(FileStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.24, 0, 0, -7, 0.98, 1.02],
        [0.5, 0, 0, 4.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [17, 5],
      run: [
        [0],
        [0.08],
        [0.3192, 0, 0, 0, 0.5],
        [0.5584, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.36],
    },
  ],
});
export { File as FileIcon };
