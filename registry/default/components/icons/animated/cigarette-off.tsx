"use client";
// Generated from icons/motion/cigarette-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CigaretteOff as CigaretteOffStatic } from "@/registry/default/components/icons/cigarette-off";

export const CigaretteOff = /* @__PURE__ */ createAnimatedIcon(CigaretteOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 3],
        [0.29, 0, 0, -2, 0.98],
        [0.44, 0, 0, 4],
        [0.59, 0, 0, -3, 0.97],
        [0.78, 0, 0, -6, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 4],
      origin: [19, 8],
      run: [
        [0],
        [0.15, 0, -0.6, 0, 1, 1, 0.5],
        [0.29],
        [0.44, 0, -0.8, 0, 1, 1, 0.4],
        [0.59],
        [0.78, 0, -1.2, 0, 1, 1, 0.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 5],
      origin: [6, 14],
      run: [
        [0],
        [0.15, 0, 0.2],
        [0.44, 0, 0.3],
        [0.59],
        [0.78, -0.2, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { CigaretteOff as CigaretteOffIcon };
