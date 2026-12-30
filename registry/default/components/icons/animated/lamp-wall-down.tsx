"use client";
// Generated from icons/motion/lamp-wall-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LampWallDown as LampWallDownStatic } from "@/registry/default/components/icons/lamp-wall-down";

export const LampWallDown = /* @__PURE__ */ createAnimatedIcon(LampWallDownStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [14, 13],
      run: [
        [0],
        [0.13, 0, 0, 9],
        [0.22, 0, 0, 3],
        [0.35, 0, 0, 13],
        [0.48, 0, 0, 14],
        [0.62, 0, 0, -12],
        [0.8, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [5, 6],
      run: [
        [0],
        [0.13, 0, 0, 1],
        [0.35, 0, 0, 2],
        [0.48, 0, 0, 2.5],
        [0.62, 0, -1, -4],
        [0.8, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { LampWallDown as LampWallDownIcon };
