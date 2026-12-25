"use client";
// Generated from icons/motion/file-scan.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileScan as FileScanStatic } from "@/registry/default/components/icons/file-scan";

export const FileScan = /* @__PURE__ */ createAnimatedIcon(FileScanStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3, 4, 5],
      origin: [18, 18],
      run: [
        [0],
        [0.26, -6, -4.2, 0, 0.7],
        [0.42, -7, -2.2, 0, 0.7],
        [0.56, -6, -4.2, 0, 0.7],
        [0.76, 0.4, 0.3, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12],
        [0.3, -1, -0.6],
        [0.56, -1, -0.6],
        [0.8, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { FileScan as FileScanIcon };
