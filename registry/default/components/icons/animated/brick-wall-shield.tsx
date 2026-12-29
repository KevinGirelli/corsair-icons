"use client";
// Generated from icons/motion/brick-wall-shield.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BrickWallShield as BrickWallShieldStatic } from "@/registry/default/components/icons/brick-wall-shield";

export const BrickWallShield = /* @__PURE__ */ createAnimatedIcon(BrickWallShieldStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [18, 17],
      run: [
        [0],
        [0.12, 0, 0.7, 5],
        [0.23, 0, -0.2],
        [0.35, 0, 0.7, -5],
        [0.47, 0, 0, 0, 0.94],
        [0.62, 0, 0.2, 0, 1.08],
        [0.8, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 7],
      origin: [8, 6],
      run: [
        [0],
        [0.48],
        [0.62, -1.2],
        [0.8, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [6],
      origin: [8, 18],
      run: [
        [0],
        [0.5],
        [0.64, -1.4],
        [0.82, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [10, 21],
      run: [
        [0],
        [0.13, 0, 0, 1],
        [0.35, 0, 0, -1],
        [0.48, 0, 0, 0, 1.01, 0.98],
        [0.62, 0, -1, -2],
        [0.8, 0, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BrickWallShield as BrickWallShieldIcon };
