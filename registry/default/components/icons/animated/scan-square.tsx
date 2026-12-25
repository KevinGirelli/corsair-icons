"use client";
// Generated from icons/motion/scan-square.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanSquare as ScanSquareStatic } from "@/registry/default/components/icons/scan-square";

export const ScanSquare = /* @__PURE__ */ createAnimatedIcon(ScanSquareStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 1.8, -1.6, -12],
        [0.24, 1.6, -1.4, -12],
        [0.4, -1.8, 1.6, 12],
        [0.48, -1.6, 1.4, 12],
        [0.64, 0.8, -0.5, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.07],
        [0.15, 1.3, -1.3],
        [0.24, 1, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.32],
        [0.4, -1.3, 1.3],
        [0.48, -1, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ScanSquare as ScanSquareIcon };
