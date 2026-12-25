"use client";
// Generated from icons/motion/scan-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanLine as ScanLineStatic } from "@/registry/default/components/icons/scan-line";

export const ScanLine = /* @__PURE__ */ createAnimatedIcon(ScanLineStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0, 0, 0, -360],
        [0.6, 0, 0, 20],
        [0.76, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.88],
        [0.66, 0, 0, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ScanLine as ScanLineIcon };
