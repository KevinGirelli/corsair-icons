"use client";
// Generated from icons/motion/bomb.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bomb as BombStatic } from "@/registry/default/components/icons/bomb";

export const Bomb = /* @__PURE__ */ createAnimatedIcon(BombStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [20.5, 3.5],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.5],
        [0.22, 0, 0, 0, 0.7],
        [0.36, 0.57, -1.11, 0, 1.5],
        [0.45, 0.07, -1.11, 0, 0.8],
        [0.54, 1.07, -1.11, 0, 1.5],
        [0.7, 0.38, 1.67, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0, 1],
      origin: [11, 22],
      run: [
        [0],
        [0.22],
        [0.36, 0, 0, 0, 1.06],
        [0.45, -0.5, 0, 0, 1.06],
        [0.54, 0.5, 0, 0, 1.06],
        [0.7, 0, 0, 0, 1.04, 0.91],
        [1],
      ],
      easing: ["linear", "", "", "", "", 0.7],
    },
  ],
});
export { Bomb as BombIcon };
