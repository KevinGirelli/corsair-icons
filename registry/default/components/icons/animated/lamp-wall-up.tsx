"use client";
// Generated from icons/motion/lamp-wall-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LampWallUp as LampWallUpStatic } from "@/registry/default/components/icons/lamp-wall-up";

export const LampWallUp = /* @__PURE__ */ createAnimatedIcon(LampWallUpStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [14, 11],
      run: [
        [0],
        [0.09, 0, 0, -5, 1.05, 0.94],
        [0.19, 0, 0, 4, 0.96, 1.05],
        [0.3, 0, 0, -6, 1.05, 0.92],
        [0.4, 0, 0, 5, 0.97, 1.04],
        [0.51, 0, 0, 0, 1.06, 0.88],
        [0.67, 0, 0, -8, 0.95, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [5, 18],
      run: [
        [0],
        [0.09, 0, 0, -1],
        [0.19, 0, 0, 1],
        [0.3, 0, 0, -1.5],
        [0.4, 0, 0, 1],
        [0.52, 0, 0.3],
        [0.67, 0, -1, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { LampWallUp as LampWallUpIcon };
