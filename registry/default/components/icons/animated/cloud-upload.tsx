"use client";
// Generated from icons/motion/cloud-upload.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudUpload as CloudUploadStatic } from "@/registry/default/components/icons/cloud-upload";

export const CloudUpload = /* @__PURE__ */ createAnimatedIcon(CloudUploadStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 1.4, 0, 1, 0.86],
        [0.24, 0, 1.4, 0, 1, 0.86],
        [0.36, 0, -2.3, 0, 1, 1.05],
        [0.48, 0, 0.9],
        [0.6, 0.4, 0, 6],
        [0.73, -0.4, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 9],
      run: [
        [0],
        [0.32],
        [0.42, 0, -1.8, 3],
        [0.55, 0, 0.7, -2],
        [0.7, 0, -0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { CloudUpload as CloudUploadIcon };
