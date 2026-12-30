"use client";
// Generated from icons/motion/moon-star.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MoonStar as MoonStarStatic } from "@/registry/default/components/icons/moon-star";

export const MoonStar = /* @__PURE__ */ createAnimatedIcon(MoonStarStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [20, 5],
      run: [
        [0],
        [0.1, 0, 0, 10, 1.12],
        [0.2, 0, 0, 0, 0.8],
        [0.32, 0, 0, -10, 1.14],
        [0.44, 0, 0, 0, 0.78],
        [0.58, 0, 0, 12, 1.12],
        [0.8, 0, 0, 0, 0.72, 0.72, 0.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [11, 13],
      run: [
        [0],
        [0.2, 0, 0, -4],
        [0.32, 0, 0, -2],
        [0.44, 0, 0, -7],
        [0.58, 0, 0, -3],
        [0.8, 0, 0, 7, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { MoonStar as MoonStarIcon };
