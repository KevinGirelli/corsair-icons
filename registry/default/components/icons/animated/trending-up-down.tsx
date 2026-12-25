"use client";
// Generated from icons/motion/trending-up-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrendingUpDown as TrendingUpDownStatic } from "@/registry/default/components/icons/trending-up-down";

export const TrendingUpDown = /* @__PURE__ */ createAnimatedIcon(TrendingUpDownStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, -8],
        [0.36, 0, 0, -9],
        [0.46, 0, 0, 14],
        [0.7, 0, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.36],
    },
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, 8],
        [0.36, 0, 0, 9],
        [0.46, 0, 0, -14],
        [0.7, 0, 0, -12],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.36],
    },
    {
      origin: [8, 12],
      run: [
        [0],
        [0.46],
        [0.54, 0, 0, -6],
        [0.63, 0, 0, 6],
        [0.72, 0, 0, -4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { TrendingUpDown as TrendingUpDownIcon };
