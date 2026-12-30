"use client";
// Generated from icons/motion/cat.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cat as CatStatic } from "@/registry/default/components/icons/cat";

export const Cat = /* @__PURE__ */ createAnimatedIcon(CatStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 14.2],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.12],
        [0.27, 0, 0, 0, 0.99, 0.9],
        [0.41, 0, 0, 0, 1, 1.12],
        [0.58, 0, 0, 0, 1, 1, 0.3],
        [0.72, 0, 0, 0, 1, 1, 0.35],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3],
      origin: [12, 16.4],
      run: [
        [0],
        [0.13, 0, -0.15],
        [0.27, 0, -0.12],
        [0.41, 0, -0.15],
        [0.52, 0, -0.1, 0, 0.92],
        [0.72, 0, -0.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 3],
        [0.27, 0, -0.4, 1],
        [0.41, 0, 0, 5],
        [0.52, 0, -0.7, 3],
        [0.66, 0, 0, -1],
        [0.82, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Cat as CatIcon };
