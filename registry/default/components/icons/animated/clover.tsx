"use client";
// Generated from icons/motion/clover.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clover as CloverStatic } from "@/registry/default/components/icons/clover";

export const Clover = /* @__PURE__ */ createAnimatedIcon(CloverStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 6, 0.97],
        [0.27, 0, 0, -1],
        [0.42, 0, 0, -6, 0.95],
        [0.57, 0, 0, 1],
        [0.73, 0, 0, 7, 0.93],
        [0.87, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [2, 22],
      run: [
        [0],
        [0.14, 0, 0, 2],
        [0.27, 0, 0, 1],
        [0.42, 0, 0, -3],
        [0.57, 0, 0, -1],
        [0.73, 0, 0, 6],
        [0.87, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Clover as CloverIcon };
