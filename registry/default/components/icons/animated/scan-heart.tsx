"use client";
// Generated from icons/motion/scan-heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanHeart as ScanHeartStatic } from "@/registry/default/components/icons/scan-heart";

export const ScanHeart = /* @__PURE__ */ createAnimatedIcon(ScanHeartStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.13, -1.4, 0.5],
        [0.27, 1.5, -1.5],
        [0.4, -0.8, 0.8],
        [0.5, 0, 0, 0, 0.93],
        [0.58, 0, 0, 0, 0.93],
        [0.72, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [12, 13],
      run: [
        [0],
        [0.44],
        [0.56, 0, 0, 0, 0.84],
        [0.7, 0, 0, 0, 1.24],
        [1],
      ],
      easing: ["linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ScanHeart as ScanHeartIcon };
