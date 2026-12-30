"use client";
// Generated from icons/motion/target.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Target as TargetStatic } from "@/registry/default/components/icons/target";

export const Target = /* @__PURE__ */ createAnimatedIcon(TargetStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.92],
        [0.27, 0, 0, 0, 1.02],
        [0.39, 0, 0, 0, 0.91],
        [0.52],
        [0.74, 0, 0, 0, 1.07],
        [0.89, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.93],
        [0.33, 0, 0, 0, 1.01],
        [0.45, 0, 0, 0, 0.92],
        [0.58],
        [0.74, 0, 0, 0, 1.07],
        [0.89, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.45],
        [0.58, 0, 0, 0, 0.78],
        [0.72, 0, 0, 0, 1.2],
        [0.86, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, -0.8],
        [0.27, 0.3],
        [0.39, 1.05],
        [0.52],
        [0.72, 0, -0.8],
        [0.86, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Target as TargetIcon };
