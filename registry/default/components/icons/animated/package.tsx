"use client";
// Generated from icons/motion/package.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Package as PackageStatic } from "@/registry/default/components/icons/package";

export const Package = /* @__PURE__ */ createAnimatedIcon(PackageStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 7],
      run: [
        [0],
        [0.14, 0.8, -0.46],
        [0.3],
        [0.46, -1, 0.57],
        [0.6],
        [0.78, 0.8, -0.46],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, 6],
        [0.3, 0, 0, -1],
        [0.46, 0, 0, -7.5],
        [0.6, 0, 0, 1],
        [0.7, 0, -1, -3],
        [0.8, 0, -0.6, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Package as PackageIcon };
