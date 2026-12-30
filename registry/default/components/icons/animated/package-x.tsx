"use client";
// Generated from icons/motion/package-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PackageX as PackageXStatic } from "@/registry/default/components/icons/package-x";

export const PackageX = /* @__PURE__ */ createAnimatedIcon(PackageXStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 3, 4, 5],
      origin: [10, 21],
      run: [
        [0],
        [0.13, -0.5, -1.1, -3],
        [0.25, -0.3, 0.3, 0, 1.01, 0.94],
        [0.37, 0, -0.1],
        [0.52, -0.7, -1.5, -4],
        [0.65, -0.5, 0.3, 0, 1, 0.92],
        [0.83, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [19, 17],
      run: [
        [0],
        [0.25, 0, 0, 5, 0.94],
        [0.37],
        [0.5, 0, 0, 0, 0.94],
        [0.65, 0, 0, -5, 0.84],
        [0.8, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { PackageX as PackageXIcon };
