"use client";
// Generated from icons/motion/brick-wall.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BrickWall as BrickWallStatic } from "@/registry/default/components/icons/brick-wall";

export const BrickWall = /* @__PURE__ */ createAnimatedIcon(BrickWallStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3, 7],
      origin: [12, 6],
      run: [
        [0],
        [0.12, 1],
        [0.24, 1.5],
        [0.48, 1.6],
        [0.63, -0.8],
        [0.81, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.06],
        [0.19, 1],
        [0.32, 2.3],
        [0.48, 2.4],
        [0.63, -0.4],
        [0.81, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 6],
      origin: [12, 18],
      run: [
        [0],
        [0.11],
        [0.24, 1],
        [0.36, 1.6],
        [0.48, 1.6],
        [0.63, -0.8],
        [0.81, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.48, -0.3],
        [0.58, 1.6, 0, 2.5],
        [0.74, -0.4, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BrickWall as BrickWallIcon };
