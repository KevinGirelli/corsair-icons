"use client";
// Generated from icons/motion/gpu.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Gpu as GpuStatic } from "@/registry/default/components/icons/gpu";

export const Gpu = /* @__PURE__ */ createAnimatedIcon(GpuStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: "center",
      run: [
        [0],
        [0.08, 0, 0, 0, 0.82],
        [0.19, 0, 0, 0, 1.12],
        [0.29, 0, 0, 0, 0.82],
        [0.38, 0, 0, 0, 1.12],
        [0.46, 0, 0, 0, 0.82],
        [0.6, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.14],
        [0.23, 0, 0, 0, 0.82],
        [0.34, 0, 0, 0, 1.12],
        [0.43, 0, 0, 0, 0.82],
        [0.51, 0, 0, 0, 1.12],
        [0.6, 0, 0, 0, 0.85],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [3, 20],
      run: [
        [0],
        [0.24],
        [0.32, -1],
        [0.4, 0.6],
        [0.48, -1],
        [0.64, 0.8, -0.8, -7],
        [0.78, 1.4, -1.4, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { Gpu as GpuIcon };
