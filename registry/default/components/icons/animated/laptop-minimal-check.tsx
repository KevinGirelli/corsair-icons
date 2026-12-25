"use client";
// Generated from icons/motion/laptop-minimal-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LaptopMinimalCheck as LaptopMinimalCheckStatic } from "@/registry/default/components/icons/laptop-minimal-check";

export const LaptopMinimalCheck = /* @__PURE__ */ createAnimatedIcon(LaptopMinimalCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [15, 8],
      run: [
        [0],
        [0.1, 0, 0, 14],
        [0.17, 0, 0, -5],
        [0.29, 0, 0, 14],
        [0.36, 0, 0, -5],
        [0.54, 0, 0, 18],
        [0.64, 0, 0.4, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16],
        [0.21, 0, 0.5],
        [0.35],
        [0.4, 0, 0.5],
        [0.62],
        [0.7, 0, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.17],
        [0.22, 0, 0.7],
        [0.36],
        [0.41, 0, 0.7],
        [0.63],
        [0.71, 0, 1.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { LaptopMinimalCheck as LaptopMinimalCheckIcon };
