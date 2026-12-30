"use client";
// Generated from icons/motion/barrel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Barrel as BarrelStatic } from "@/registry/default/components/icons/barrel";

export const Barrel = /* @__PURE__ */ createAnimatedIcon(BarrelStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 12],
      run: [
        [0],
        [0.13, -0.8],
        [0.26, 0.8],
        [0.39, -1],
        [0.53, 0.4],
        [0.68, -0.6],
        [0.84, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [14, 12],
      run: [
        [0],
        [0.13, -0.8],
        [0.26, 0.8],
        [0.39, -1],
        [0.53, 0.4],
        [0.68, -0.6],
        [0.84, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, -0.5, 0, -3],
        [0.26, 0.5, 0, 3],
        [0.39, -0.7, 0, -4],
        [0.53, 0, 0, 0, 1.03, 0.95],
        [0.68, 0, -1, 2, 0.98, 1.04],
        [0.84, 0, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Barrel as BarrelIcon };
