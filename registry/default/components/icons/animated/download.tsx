"use client";
// Generated from icons/motion/download.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Download as DownloadStatic } from "@/registry/default/components/icons/download";

export const Download = /* @__PURE__ */ createAnimatedIcon(DownloadStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.2, 0, -1.6, 0, 1, 0.867],
        [0.38, 0, 1.6, 0, 1, 1.067],
        [0.5, 0, 3.4, 0, 1, 0.917],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 15],
      run: [
        [0],
        [0.2, 0, -3.2, 0, 1.06, 1],
        [0.38, 0, 2.4, 0, 0.88, 1],
        [0.5, 0, 2.4, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.37],
        [0.496, 0, 1.8, 0, 1.03, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Download as DownloadIcon };
