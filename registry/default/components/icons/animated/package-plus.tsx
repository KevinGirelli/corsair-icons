"use client";
// Generated from icons/motion/package-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PackagePlus as PackagePlusStatic } from "@/registry/default/components/icons/package-plus";

export const PackagePlus = /* @__PURE__ */ createAnimatedIcon(PackagePlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [19, 17],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.78],
        [0.25, 0, 0, 0, 1.05],
        [0.38, 0, 0, 0, 0.72],
        [0.5, 0, 0, 0, 1.05],
        [0.7, 0, 0, 9, 0.65],
        [0.86, 0, 0, -2, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 3, 4, 5],
      origin: [9, 13],
      run: [
        [0],
        [0.19, -0.5, -0.4, 0, 1.03],
        [0.31, 0, 0, 0, 0.94],
        [0.44, -0.6, -0.5, 0, 1.03],
        [0.56, 0, 0, 0, 0.92],
        [0.7, 0, 0, -3, 0.97],
        [0.86, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { PackagePlus as PackagePlusIcon };
