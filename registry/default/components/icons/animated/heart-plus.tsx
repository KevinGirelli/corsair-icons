"use client";
// Generated from icons/motion/heart-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HeartPlus as HeartPlusStatic } from "@/registry/default/components/icons/heart-plus";

export const HeartPlus = /* @__PURE__ */ createAnimatedIcon(HeartPlusStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [18, 15],
      run: [
        [0],
        [0.11, 0, 0, -7, 1.02],
        [0.24, 0, 0, 0, 0.86],
        [0.38, 0, 0, 6],
        [0.51, 0, 0, 0, 0.84],
        [0.7, 0, 0, -7, 1.02],
        [0.85, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [18, 15],
      run: [
        [0],
        [0.24, 0, 0, 2],
        [0.38, 0, 0, -1],
        [0.51, 0, 0, 4],
        [0.66, 0, 0, -1],
        [0.8, 0, 0, 6.2, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { HeartPlus as HeartPlusIcon };
