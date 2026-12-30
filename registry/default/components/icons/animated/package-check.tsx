"use client";
// Generated from icons/motion/package-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PackageCheck as PackageCheckStatic } from "@/registry/default/components/icons/package-check";

export const PackageCheck = /* @__PURE__ */ createAnimatedIcon(PackageCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [18, 18],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.8],
        [0.3, 0, 0, 0, 0.9],
        [0.45, 0, 0, 0, 0.7],
        [0.7, 0, 0, 0, 1.18],
        [0.86, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2, 3, 4],
      origin: [9, 13],
      run: [
        [0],
        [0.15, 0, 0, -3],
        [0.3, 0, 0, 2],
        [0.45, -0.5, 0, -5],
        [0.7, -1.1, -0.7],
        [0.86, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { PackageCheck as PackageCheckIcon };
