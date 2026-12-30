"use client";
// Generated from icons/motion/bird.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bird as BirdStatic } from "@/registry/default/components/icons/bird";

export const Bird = /* @__PURE__ */ createAnimatedIcon(BirdStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 18],
      run: [
        [0],
        [0.11, 0, 0, 5],
        [0.21, 0, 0, -2],
        [0.34, 0, 0, 6.5],
        [0.46, 0, 0, -2.5],
        [0.62, 0, 0, 1],
        [0.79, 0, -1, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [5],
      origin: [7, 18],
      run: [
        [0],
        [0.21, 0, 0, -6],
        [0.28, 0, 0, 0.3],
        [0.46, 0, 0, -7],
        [0.53, 0, 0, 0.3],
        [0.62],
        [0.79, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [20, 7.5],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.1, 0.88],
        [0.21],
        [0.34, 0, 0, 0, 1.1, 0.85],
        [0.46],
        [0.79, 0, 0, 0, 1.05, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [16, 7],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 1, 0.4],
        [0.21],
        [0.46, 0, 0, 0, 1, 1, 0.45],
        [0.62],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Bird as BirdIcon };
