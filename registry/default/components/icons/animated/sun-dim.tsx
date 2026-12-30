"use client";
// Generated from icons/motion/sun-dim.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SunDim as SunDimStatic } from "@/registry/default/components/icons/sun-dim";

export const SunDim = /* @__PURE__ */ createAnimatedIcon(SunDimStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.9, 0.9, 0.3],
        [0.31, 0, 0, 0, 1.1],
        [0.46, 0, 0, 0, 0.92, 0.92, 0.4],
        [0.6, 0, 0, 0, 1.04],
        [0.8, 0, 0, 0, 0.88, 0.88, 0.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.86],
        [0.31, 0, 0, 0, 1.1],
        [0.46, 0, 0, 0, 0.92],
        [0.6, 0, 0, 0, 1.03],
        [0.8, 0, 0, 0, 0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { SunDim as SunDimIcon };
