"use client";
// Generated from icons/motion/hard-drive-upload.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HardDriveUpload as HardDriveUploadStatic } from "@/registry/default/components/icons/hard-drive-upload";

export const HardDriveUpload = /* @__PURE__ */ createAnimatedIcon(HardDriveUploadStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.9],
        [0.32, 0, 0, 0, 1.03, 0.86],
        [0.44, 0, 0, 0, 0.98, 1.08],
        [0.55, 0, 0, 0, 1.02, 0.92],
        [0.67, 0, 0, 0, 0.98, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 0],
      run: [
        [0],
        [0.14, 0, 0.8],
        [0.3, 0, 1.2],
        [0.42, 0, -1.8],
        [0.53, 0, 0.3],
        [0.65, 0, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3, 4],
      origin: "center",
      run: [
        [0],
        [0.18],
        [0.3, 0, 0, 0, 1.2, 0.74],
        [0.44, 0, 0, 0, 1.3],
        [0.55, 0, 0, 0, 1.2, 0.74],
        [0.68, 0, 0, 0, 1.3],
        [1],
      ],
      easing: ["linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.16, 0, 1],
        [0.32, 0, 1, -3],
        [0.46, 0, -0.6, 3],
        [0.6, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { HardDriveUpload as HardDriveUploadIcon };
