"use client";
// Generated from icons/motion/file-volume.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileVolume as FileVolumeStatic } from "@/registry/default/components/icons/file-volume";

export const FileVolume = /* @__PURE__ */ createAnimatedIcon(FileVolumeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [3, 18],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.88],
        [0.26, 0, 0, 0, 1.05],
        [0.44],
        [0.62, -1, 0, 0, 0.92],
        [0.78, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.14, -0.2, 0, 0, 1, 1, 0],
        [0.34, 0.9],
        [0.58, -0.5, 0, 0, 1, 1, 0.5],
        [0.76, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.18],
        [0.38, 1.4, -0.8],
        [0.62, 0.2],
        [0.8, -0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileVolume as FileVolumeIcon };
