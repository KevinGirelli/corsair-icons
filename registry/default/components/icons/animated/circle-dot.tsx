"use client";
// Generated from icons/motion/circle-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleDot as CircleDotStatic } from "@/registry/default/components/icons/circle-dot";

export const CircleDot = /* @__PURE__ */ createAnimatedIcon(CircleDotStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, -1.9],
        [0.27, 1.5],
        [0.41, 0, -1.9],
        [0.55, 0, 1.5, 0, 1.15],
        [0.72, 0, 0, 0, 1.25],
        [0.88, 0, 0, 0, 0.85],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 1.2],
        [0.27, -1],
        [0.41, 0, 1.2],
        [0.55, 0, -1],
        [0.72, 0, 0, 0, 1.05],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { CircleDot as CircleDotIcon };
