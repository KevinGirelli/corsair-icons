"use client";
// Generated from icons/motion/scan-box.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanBox as ScanBoxStatic } from "@/registry/default/components/icons/scan-box";

export const ScanBox = /* @__PURE__ */ createAnimatedIcon(ScanBoxStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 5, 6],
      origin: [12, 12],
      run: [
        [0],
        [0.09, 1.1, 0, 8],
        [0.18, -1.1, 0, -8],
        [0.27, 1.1, 0, 8],
        [0.36],
        [0.56, 0, 0.5, 0, 1, 0.94],
        [0.7, 0, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.32],
        [0.44, 0, 0, 0, 0.88],
        [0.58, 0, 0, 0, 0.88],
        [0.7, 0, 0, 0, 1.09],
        [1],
      ],
      easing: ["linear", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ScanBox as ScanBoxIcon };
