"use client";
// Generated from icons/motion/cigarette.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cigarette as CigaretteStatic } from "@/registry/default/components/icons/cigarette";

export const Cigarette = /* @__PURE__ */ createAnimatedIcon(CigaretteStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [19, 8],
      run: [
        [0],
        [0.14, 0, -1, 0, 1, 1, 0.5],
        [0.3],
        [0.46, 0, -1.4, 2, 1, 1, 0.4],
        [0.62, 0, 0.2],
        [0.8, 0, -1.7, -3, 1, 1, 0.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2, 4],
      origin: [2, 16],
      run: [
        [0],
        [0.3, 0, 0, -0.8],
        [0.46, 0, 0, -1.5],
        [0.62, 0, 0.3],
        [0.8, 0, 1, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Cigarette as CigaretteIcon };
