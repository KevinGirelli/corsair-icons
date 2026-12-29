"use client";
// Generated from icons/motion/birdhouse.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Birdhouse as BirdhouseStatic } from "@/registry/default/components/icons/birdhouse";

export const Birdhouse = /* @__PURE__ */ createAnimatedIcon(BirdhouseStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [12, 10],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.94],
        [0.41, 0, 0, 0, 0.92],
        [0.52, 0, 0, 0, 1.04],
        [0.6, 0, 0, 0, 0.9],
        [0.68, 0, 0, 0, 1.04],
        [0.82, 0, 0, 0, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [12, 8],
      run: [
        [0],
        [0.27, 0, -0.2],
        [0.41, 0, 0.15],
        [0.52, 0, -0.4],
        [0.6, 0, 0.1],
        [0.68, 0, -0.6],
        [0.82, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 2.5],
        [0.27, 0, 0, -1.5],
        [0.41, 0, 0, -4],
        [0.52, 0, 0, 1],
        [0.68, 0, 0, 1],
        [0.82, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Birdhouse as BirdhouseIcon };
