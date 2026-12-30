"use client";
// Generated from icons/motion/toothbrush.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Toothbrush as ToothbrushStatic } from "@/registry/default/components/icons/toothbrush";

export const Toothbrush = /* @__PURE__ */ createAnimatedIcon(ToothbrushStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [6, 18],
      run: [
        [0],
        [0.09, 0.9, -0.9],
        [0.18, -0.8, 0.8],
        [0.27, 0.9, -0.9],
        [0.37, -0.6, 0.6, 2],
        [0.51, -0.4, 0.6, 6],
        [0.66, 0.6, -0.8, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [14.6, 11.4],
      run: [
        [0],
        [0.09, 0, 0, -3],
        [0.18, 0, 0, 3],
        [0.27, 0, 0, -4],
        [0.37, 0, 0, 3],
        [0.51, 0, 0, 6],
        [0.66, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Toothbrush as ToothbrushIcon };
