"use client";
// Generated from icons/motion/package-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PackageMinus as PackageMinusStatic } from "@/registry/default/components/icons/package-minus";

export const PackageMinus = /* @__PURE__ */ createAnimatedIcon(PackageMinusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [19, 17],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.7, 1],
        [0.23],
        [0.34, 0, 0, 0, 0.65, 1],
        [0.45],
        [0.57, 0, 0, 0, 0.6, 1],
        [0.76, 0, 0, 0, 1.04, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2, 3, 4],
      origin: [10, 21],
      run: [
        [0],
        [0.18, 0, -0.6],
        [0.29, 0, 0.1],
        [0.4, 0, -0.7],
        [0.51, 0, 0.1],
        [0.64, -0.7, -0.9],
        [0.82, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { PackageMinus as PackageMinusIcon };
