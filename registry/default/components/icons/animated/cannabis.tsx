"use client";
// Generated from icons/motion/cannabis.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cannabis as CannabisStatic } from "@/registry/default/components/icons/cannabis";

export const Cannabis = /* @__PURE__ */ createAnimatedIcon(CannabisStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 18],
      run: [
        [0],
        [0.14, 0, 0, -3, 0.94, 1.03],
        [0.28, 0, 0, 0, 1.01, 0.97],
        [0.43, 0, 0, 4, 0.9, 1.05],
        [0.58, 0, 0, 0, 1.03, 0.94],
        [0.74, 0, 0, -6, 1.02],
        [0.89, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, -0.3],
        [0.28],
        [0.43, 0, -0.5],
        [0.58, 0, 0.2],
        [0.74, 0, 0, -6],
        [0.89, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Cannabis as CannabisIcon };
