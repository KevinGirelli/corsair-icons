"use client";
// Generated from icons/motion/cloud-download.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudDownload as CloudDownloadStatic } from "@/registry/default/components/icons/cloud-download";

export const CloudDownload = /* @__PURE__ */ createAnimatedIcon(CloudDownloadStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12, 0, 1.8],
        [0.23, 0, -0.5],
        [0.35, 0, 1.8],
        [0.46, 0, -0.5],
        [0.6, 0, 2.4],
        [0.73, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 3],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.08],
        [0.24, 0, 0, 0, 1, 0.97],
        [0.36, 0, 0, 0, 1, 1.08],
        [0.47, 0, 0, 0, 1, 0.97],
        [0.61, 0, 0, 0, 1, 1.12],
        [0.74, 0, -1.4, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { CloudDownload as CloudDownloadIcon };
