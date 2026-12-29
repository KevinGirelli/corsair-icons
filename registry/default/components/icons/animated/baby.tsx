"use client";
// Generated from icons/motion/baby.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Baby as BabyStatic } from "@/registry/default/components/icons/baby";

export const Baby = /* @__PURE__ */ createAnimatedIcon(BabyStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, -0.7],
        [0.25, 0, 0.4, -8],
        [0.34, 0, 0.4, 8],
        [0.43, 0, 0.4, -8],
        [0.52, 0, 0.4, 6],
        [0.68, 0, -0.9, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, -1],
        [0.25, 0, 0.4, -8, 1, 0.62],
        [0.34, 0, 0.4, 8, 1, 0.62],
        [0.43, 0, 0.4, -8, 1, 0.62],
        [0.52, 0, 0.4, 6, 1, 0.62],
        [0.68, 0, -1.3, 0, 1.144],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 16.2],
      run: [
        [0],
        [0.12, 0, -0.7, 0, 1.12],
        [0.25, 0.585, -0.341, -8, 0.82],
        [0.34, -0.585, -0.341, 8, 0.82],
        [0.43, 0.585, -0.341, -8, 0.82],
        [0.52, -0.439, -0.323, 6, 0.82],
        [0.68, 0, -0.732, 0, 1.165],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Baby as BabyIcon };
