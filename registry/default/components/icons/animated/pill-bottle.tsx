"use client";
// Generated from icons/motion/pill-bottle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PillBottle as PillBottleStatic } from "@/registry/default/components/icons/pill-bottle";

export const PillBottle = /* @__PURE__ */ createAnimatedIcon(PillBottleStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 7],
      run: [
        [0],
        [0.12, 0.4, 0, 0, 1.02, 0.91],
        [0.24, 0, 0, 0, 0.98, 1.04],
        [0.37, -0.5, 0, 0, 1.03, 0.9],
        [0.49, 0, 0, 0, 0.97, 1.05],
        [0.66, 0.6, 0, 0, 1.03, 0.89],
        [0.82, 0, 0, 0, 0.98, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.24, 0, 0, -3],
        [0.37, 0, 0.4],
        [0.49, 0, 0, 4],
        [0.66, 0, 0, -6],
        [0.82, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { PillBottle as PillBottleIcon };
