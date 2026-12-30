"use client";
// Generated from icons/motion/package-open.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PackageOpen as PackageOpenStatic } from "@/registry/default/components/icons/package-open";

export const PackageOpen = /* @__PURE__ */ createAnimatedIcon(PackageOpenStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.02, 0.96],
        [0.27, 0, 0, 0, 0.99, 1.03],
        [0.41, 0, 0, 0, 1.02, 0.96],
        [0.55, 0, 0, 0, 0.98, 1.05],
        [0.71, 0, 0, 0, 1.05, 0.86],
        [0.86, 0, 0, 0, 0.99, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, -3],
        [0.27, 0, 0, 3],
        [0.41, 0, 0, -4],
        [0.55, 0, -1.1, 5],
        [0.71, 0, 0.3],
        [0.86, 0, -0.5, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { PackageOpen as PackageOpenIcon };
