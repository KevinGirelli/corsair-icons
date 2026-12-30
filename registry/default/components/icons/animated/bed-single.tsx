"use client";
// Generated from icons/motion/bed-single.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BedSingle as BedSingleStatic } from "@/registry/default/components/icons/bed-single";

export const BedSingle = /* @__PURE__ */ createAnimatedIcon(BedSingleStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.1, 0, 0, -1.6],
        [0.18],
        [0.3, 0, 0, 2],
        [0.38],
        [0.5, 0, 0.3],
        [0.65, 0, -1.8, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 18],
      run: [
        [0],
        [0.1, 0, 0.4],
        [0.18],
        [0.3, 0, 0.5],
        [0.38],
        [0.5, 0, 0.6],
        [0.66, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.38],
        [0.5, 0, 0, 0, 1, 0.9],
        [0.67, 0, 0, 0, 1, 1.12],
        [0.84, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BedSingle as BedSingleIcon };
