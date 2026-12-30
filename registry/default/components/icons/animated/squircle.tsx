"use client";
// Generated from icons/motion/squircle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Squircle as SquircleStatic } from "@/registry/default/components/icons/squircle";

export const Squircle = /* @__PURE__ */ createAnimatedIcon(SquircleStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.03, 0.94],
        [0.24, 0, 0, 0, 0.94, 1.05],
        [0.36, 0, 0, 0, 1.05, 0.9],
        [0.48, 0, 0, 0, 0.92, 1.08],
        [0.65, 0, 0, 3, 1.06, 0.89],
        [0.84, 0, 0, 0, 0.96, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Squircle as SquircleIcon };
