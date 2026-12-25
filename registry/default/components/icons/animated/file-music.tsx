"use client";
// Generated from icons/motion/file-music.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileMusic as FileMusicStatic } from "@/registry/default/components/icons/file-music";

export const FileMusic = /* @__PURE__ */ createAnimatedIcon(FileMusicStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [6, 20],
      run: [
        [0],
        [0.16, 0, 0, 13],
        [0.34, 0, 0, -10],
        [0.52, 0, 0, 9],
        [0.7, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.04],
        [0.2, 0.3, -1.1, 3],
        [0.38, -0.4, 0, -4],
        [0.56, 0.3, 0, 2.5],
        [0.74, 0, 0, -0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FileMusic as FileMusicIcon };
