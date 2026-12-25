"use client";
// Generated from icons/motion/scan-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScanSearch as ScanSearchStatic } from "@/registry/default/components/icons/scan-search";

export const ScanSearch = /* @__PURE__ */ createAnimatedIcon(ScanSearchStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4, 5],
      run: [
        [0],
        [0.14, -2.5, -2.5],
        [0.3, 2.3, -2.4],
        [0.48, -2.4, 2.2],
        [0.62, 0.8, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "linear", "linear", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12],
        [0.18, -1.3, -1.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.28],
        [0.34, 1.3, -1.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.46],
        [0.52, -1.3, 1.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ScanSearch as ScanSearchIcon };
