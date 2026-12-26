"use client";
// Generated from icons/motion/hard-drive-download.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HardDriveDownload as HardDriveDownloadStatic } from "@/registry/default/components/icons/hard-drive-download";

export const HardDriveDownload = /* @__PURE__ */ createAnimatedIcon(HardDriveDownloadStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12, 0, 1.4],
        [0.22, 0, -0.6],
        [0.33, 0, 1.6],
        [0.44, 0, -1.2],
        [0.54, 0, 2],
        [0.72, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2, 3, 4],
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.9],
        [0.22, 0, 0, 0, 1, 1.04],
        [0.33, 0, 0, 0, 1.01, 0.88],
        [0.44, 0, 0, 0, 1, 1.04],
        [0.54, 0, 0, 0, 1.04, 0.84],
        [0.72, 0, 0, 0, 1.04, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { HardDriveDownload as HardDriveDownloadIcon };
