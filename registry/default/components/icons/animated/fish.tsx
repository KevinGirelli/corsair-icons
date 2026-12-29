"use client";
// Generated from icons/motion/fish.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Fish as FishStatic } from "@/registry/default/components/icons/fish";

export const Fish = /* @__PURE__ */ createAnimatedIcon(FishStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [7, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.9, 1],
        [0.2, 0, 0, 0, 1.05, 1],
        [0.31, 0, 0, 0, 0.88, 1],
        [0.42, 0, 0, 0, 1.06, 1],
        [0.54, 0, 0, 0, 0.86, 1],
        [0.68, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [4],
      origin: [13, 6.3],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.92],
        [0.42, 0, 0, 0, 1, 0.9],
        [0.54, 0, 0, 0, 1, 1.05],
        [0.68, 0, 0, 0, 1, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [5],
      origin: [13.5, 17.8],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.92],
        [0.42, 0, 0, 0, 1, 0.9],
        [0.54, 0, 0, 0, 1, 1.05],
        [0.68, 0, 0, 0, 1, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [13, 12],
      run: [
        [0],
        [0.1, -0.4],
        [0.2, 0.5, 0, -2],
        [0.31, -0.5, 0, 1],
        [0.42, 0.7, 0, 2.5],
        [0.54, -0.8],
        [0.68, 1.1, 0, -3.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Fish as FishIcon };
