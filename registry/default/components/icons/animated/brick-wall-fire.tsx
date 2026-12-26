"use client";
// Generated from icons/motion/brick-wall-fire.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BrickWallFire as BrickWallFireStatic } from "@/registry/default/components/icons/brick-wall-fire";

export const BrickWallFire = /* @__PURE__ */ createAnimatedIcon(BrickWallFireStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [17, 22],
      run: [
        [0],
        [0.12, 0.8, 0, 0, 1, 0.9],
        [0.24, -0.8],
        [0.38, 0.9, 0, 0, 1.02, 0.85],
        [0.52, -0.9],
        [0.7, 0, 0, 0, 1.05, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2, 3, 4, 5, 6],
      run: [
        [0],
        [0.22],
        [0.29, -0.8],
        [0.4],
        [0.5],
        [0.57, -1.2],
        [0.66, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { BrickWallFire as BrickWallFireIcon };
