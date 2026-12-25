"use client";
// Generated from icons/motion/scan-eye.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanEye as ScanEyeStatic } from "@/registry/default/components/icons/scan-eye";

export const ScanEye = /* @__PURE__ */ createAnimatedIcon(ScanEyeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0, 0, 0, -180],
        [0.13, 0, 0, -135, 0.98],
        [0.26, 0, 0, -90],
        [0.46, 0, 0, -90],
        [0.57, 0, 0, -45, 0.98],
        [0.68, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, 0, 0, 0.9, 0.74],
        [0.28, -0.8, 0, 0, 0.9, 0.74],
        [0.44, 0.8, 0, 0, 0.9, 0.74],
        [0.62, 0, 0, 0, 0.9, 0.74],
        [0.76, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ScanEye as ScanEyeIcon };
