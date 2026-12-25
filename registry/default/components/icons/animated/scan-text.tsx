"use client";
// Generated from icons/motion/scan-text.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanText as ScanTextStatic } from "@/registry/default/components/icons/scan-text";

export const ScanText = /* @__PURE__ */ createAnimatedIcon(ScanTextStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [11, 8],
      run: [
        [0],
        [0.11, 2.4],
        [0.22, 0.2, 0, 4],
        [0.34, 2.2],
        [0.48, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [5],
      origin: [12, 12],
      run: [
        [0],
        [0.13, -2],
        [0.24, 1.8, 0, -4],
        [0.36, -1.6],
        [0.5, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [6],
      origin: [10, 16],
      run: [
        [0],
        [0.1, 3],
        [0.2, 0.4, 0, -5],
        [0.32, 3],
        [0.48, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.34],
        [0.42, 0, 0, 0, 0.94],
        [0.5, 0, 0, 0, 0.95],
        [0.58, 0, 0, 0, 0.89],
        [0.7, 0, 0, 0, 0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ScanText as ScanTextIcon };
