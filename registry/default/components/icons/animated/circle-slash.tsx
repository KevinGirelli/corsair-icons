"use client";
// Generated from icons/motion/circle-slash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleSlash as CircleSlashStatic } from "@/registry/default/components/icons/circle-slash";

export const CircleSlash = /* @__PURE__ */ createAnimatedIcon(CircleSlashStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.72],
        [0.28, 0, 0, 0, 1.05],
        [0.44, 0, 0, 14, 0.7],
        [0.58, 0, 0, 0, 1.05],
        [0.76, 0, 0, -12, 1.15],
        [0.91, 0, 0, 3, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.03],
        [0.28, 0, 0, 0, 0.95],
        [0.44, 0, 0, 0, 1.03],
        [0.58, 0, 0, 0, 0.92],
        [0.76, 0, 0, 0, 1.02],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.28, -0.6],
        [0.44, 0.6],
        [0.58],
        [0.76, 0, -1],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { CircleSlash as CircleSlashIcon };
