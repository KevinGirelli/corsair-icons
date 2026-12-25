"use client";
// Generated from icons/motion/file-axis-3d.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileAxis3d as FileAxis3dStatic } from "@/registry/default/components/icons/file-axis-3d";

export const FileAxis3d = /* @__PURE__ */ createAnimatedIcon(FileAxis3dStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [8, 18],
      run: [
        [0],
        [0.24, 0, 0, -13],
        [0.5, 0, 0, 15],
        [0.7, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [8, 18],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.86, 1.05],
        [0.5, 0, 0, 0, 1.05, 0.86],
        [0.7, 0, 0, 0, 0.98, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.24, 0, 1.1, -3],
        [0.5, 0, -0.1, 3],
        [0.7, 0, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileAxis3d as FileAxis3dIcon };
