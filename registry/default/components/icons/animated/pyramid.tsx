"use client";
// Generated from icons/motion/pyramid.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pyramid as PyramidStatic } from "@/registry/default/components/icons/pyramid";

export const Pyramid = /* @__PURE__ */ createAnimatedIcon(PyramidStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 20],
      run: [
        [0],
        [0.14, 0, 0, -5],
        [0.28, 0, 0, 3],
        [0.42, 0, 0, 6, 0.97, 1.02],
        [0.56, 0, 0, -4],
        [0.76, 0, 0, 0, 1.05, 0.93],
        [0.91, 0, 0, 0, 0.99, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.14, -1],
        [0.28, 0.4],
        [0.42, 1.2],
        [0.56, -0.4],
        [0.76],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Pyramid as PyramidIcon };
