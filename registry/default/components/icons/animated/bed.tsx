"use client";
// Generated from icons/motion/bed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bed as BedStatic } from "@/registry/default/components/icons/bed";

export const Bed = /* @__PURE__ */ createAnimatedIcon(BedStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [12, 17],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 0.95],
        [0.2, 0, 0, 0, 1, 0.99],
        [0.33, 0, 0, 0, 1, 0.91],
        [0.47, 0, 0, 0, 1, 0.88],
        [0.61, 0, 0, 0, 1, 1.14],
        [0.78, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [2, 20],
      run: [
        [0],
        [0.47, 0, 0, 0, 1, 0.98],
        [0.62, 0, 0, 0, 1, 1.08],
        [0.8, 0, 0, 0, 1, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.33, 0, 0, 0.6],
        [0.47],
        [0.62, 0, -1.1, -2],
        [0.8, 0, 0.2, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Bed as BedIcon };
