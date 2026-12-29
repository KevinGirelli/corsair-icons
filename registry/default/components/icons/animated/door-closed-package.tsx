"use client";
// Generated from icons/motion/door-closed-package.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DoorClosedPackage as DoorClosedPackageStatic } from "@/registry/default/components/icons/door-closed-package";

export const DoorClosedPackage = /* @__PURE__ */ createAnimatedIcon(DoorClosedPackageStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 4],
      origin: [18, 21],
      run: [
        [0],
        [0.14, 0, 0, 5],
        [0.23, 0, 0, -4],
        [0.36, 0, 0, -6],
        [0.45, 0, 0, 4],
        [0.54, 0, 0, 0, 1.04, 0.9],
        [0.68, 0, 0, -6.5, 0.98, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [9, 12],
      run: [
        [0],
        [0.09, 0, 1.1],
        [0.18],
        [0.28, 0, 1.4],
        [0.38],
        [0.54, 0, 0.3],
        [0.7, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.54],
        [0.69, -1, -0.5, -1],
        [0.85, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { DoorClosedPackage as DoorClosedPackageIcon };
