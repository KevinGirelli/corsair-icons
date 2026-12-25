"use client";
// Generated from icons/motion/badge-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeMinus as BadgeMinusStatic } from "@/registry/default/components/icons/badge-minus";

export const BadgeMinus = /* @__PURE__ */ createAnimatedIcon(BadgeMinusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.16],
        [0.46, 0, 0, -68],
        [0.64, 0, 0, -32],
        [0.76, 0, 0, -45],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 3],
        [0.3, 0.624, 2.934, -12],
        [0.46, 1.847, 2.364, -38],
        [0.62, -1.124, 2.782, 22],
        [0.76, 0.418, 2.971, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { BadgeMinus as BadgeMinusIcon };
