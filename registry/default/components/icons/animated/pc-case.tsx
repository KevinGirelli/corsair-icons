"use client";
// Generated from icons/motion/pc-case.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PcCase as PcCaseStatic } from "@/registry/default/components/icons/pc-case";

export const PcCase = /* @__PURE__ */ createAnimatedIcon(PcCaseStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.07, 0, 0, 0, 0.6],
        [0.16],
        [0.62],
        [0.74, 0, 0, 0, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.2],
        [0.26, 1, 0, 0, 0.92, 1],
        [0.32, -1, 0, 0, 0.92, 1],
        [0.38],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.34],
        [0.4, 1, 0, 0, 0.92, 1],
        [0.46, -1, 0, 0, 0.92, 1],
        [0.52],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.46],
        [0.52, -0.8, 0, -2],
        [0.58, 0.8, 0, 2],
        [0.64, -0.8, 0, -2],
        [0.76, 0, -1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { PcCase as PcCaseIcon };
