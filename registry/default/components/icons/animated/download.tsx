"use client";
// Generated from icons/motion/download.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Download as DownloadStatic } from "@/registry/default/components/icons/download";

export const Download = /* @__PURE__ */ createAnimatedIcon(DownloadStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0, 2],
      run: [
        [0],
        [0.45, 0, 2],
        [1],
      ],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.35],
        [0.575, 0, 0, 0, 1, 0.85],
        [0.8],
        [1],
      ],
    },
  ],
});
export { Download as DownloadIcon };
