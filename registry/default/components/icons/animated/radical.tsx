"use client";
// Generated from icons/motion/radical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Radical as RadicalStatic } from "@/registry/default/components/icons/radical";

export const Radical = /* @__PURE__ */ createAnimatedIcon(RadicalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [9, 20],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.98, 1.05],
        [0.26, 0, 0, 0, 1.02, 0.95],
        [0.39, 0, 0, 0, 0.96, 1.08],
        [0.52, 0, 0, 0, 1.03, 0.92],
        [0.7, 0, -1.4, -9],
        [0.86, 0, 0.4, 2, 1.05, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [9, 20],
      run: [
        [0],
        [0.39, 0, 0, 3],
        [0.52, 0, 0, -3],
        [0.7, 0, 0, -7],
        [0.86, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { Radical as RadicalIcon };
