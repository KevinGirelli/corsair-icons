"use client";
// Generated from icons/motion/toy-brick.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ToyBrick as ToyBrickStatic } from "@/registry/default/components/icons/toy-brick";

export const ToyBrick = /* @__PURE__ */ createAnimatedIcon(ToyBrickStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7.5, 8],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.08],
        [0.27],
        [0.41, 0, 0, 0, 1, 1.08],
        [0.54, 0, 0, 0, 1.02, 0.9],
        [0.74, 0, 0, 0, 1, 1.1],
        [0.88, 0, 0, 0, 1, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [16.5, 8],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 1.08],
        [0.32],
        [0.45, 0, 0, 0, 1, 1.08],
        [0.57, 0, 0, 0, 1.02, 0.9],
        [0.74, 0, 0, 0, 1, 1.1],
        [0.88, 0, 0, 0, 1, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.45],
        [0.57, 0, 0, 0, 1.02, 0.95],
        [0.74, 0, -2.4, -6],
        [0.88, 0, 0.3, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { ToyBrick as ToyBrickIcon };
