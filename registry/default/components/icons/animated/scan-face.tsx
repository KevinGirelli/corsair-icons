"use client";
// Generated from icons/motion/scan-face.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanFace as ScanFaceStatic } from "@/registry/default/components/icons/scan-face";

export const ScanFace = /* @__PURE__ */ createAnimatedIcon(ScanFaceStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [9, 9],
      run: [
        [0],
        [0.15, -1.6],
        [0.32, 1],
        [0.62, 1, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [6],
      origin: [15, 9],
      run: [
        [0],
        [0.15, -1.6],
        [0.32, 1],
        [0.42, 1, 0.3, 0, 0.8, 0.49],
        [0.6, 1, 0.3, 0, 0.8, 0.49],
        [0.72, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [12, 15],
      run: [
        [0],
        [0.15, -1.2],
        [0.32, 1],
        [0.44, 1, 0, -12, 1.12],
        [0.62, 1, 0, -12, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.38],
        [0.5, 0, 0, 7],
        [0.63, 0, 0, -6],
        [0.76, 0, 0, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { ScanFace as ScanFaceIcon };
