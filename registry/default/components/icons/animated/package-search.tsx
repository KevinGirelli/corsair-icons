"use client";
// Generated from icons/motion/package-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PackageSearch as PackageSearchStatic } from "@/registry/default/components/icons/package-search";

export const PackageSearch = /* @__PURE__ */ createAnimatedIcon(PackageSearchStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 5],
      origin: [18.5, 16.5],
      run: [
        [0],
        [0.14, 0.8, -0.2],
        [0.28, 0.1, 0.6],
        [0.42, 0.9, 0.4],
        [0.56, 0.1, 0.8],
        [0.74, 0.8, 0.8, 0, 1.06],
        [0.89, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2, 3, 4],
      origin: [9, 13],
      run: [
        [0],
        [0.28, -0.3],
        [0.42, 0, 0, -2],
        [0.56, -0.4, -0.2, 2],
        [0.74, -0.6, -0.9, -1],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { PackageSearch as PackageSearchIcon };
