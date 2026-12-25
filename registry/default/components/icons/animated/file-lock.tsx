"use client";
// Generated from icons/motion/file-lock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileLock as FileLockStatic } from "@/registry/default/components/icons/file-lock";

export const FileLock = /* @__PURE__ */ createAnimatedIcon(FileLockStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [7, 13],
      run: [
        [0],
        [0.18, 0, 0, 10],
        [0.38, 0, 0, -4],
        [0.56, 0, 0, 6],
        [0.72, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [20, 22],
      run: [
        [0],
        [0.06],
        [0.24, -1, 0, -2.5],
        [0.44, 0.5, 0, 1.2],
        [0.62, -0.4, 0, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileLock as FileLockIcon };
