"use client";
// Generated from icons/motion/popsicle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Popsicle as PopsicleStatic } from "@/registry/default/components/icons/popsicle";

export const Popsicle = /* @__PURE__ */ createAnimatedIcon(PopsicleStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [16.7, 16.7],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.97],
        [0.22, 0, 0, 0, 1.01],
        [0.34, 0, 0, 0, 0.95],
        [0.45, 0, 0, 0, 1.01],
        [0.58, 0, 0, 0, 0.9],
        [0.74, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [22, 22],
      run: [
        [0],
        [0.11, 0, 0, 4],
        [0.22, 0, 0, -2],
        [0.34, 0, 0, 6],
        [0.45, 0, 0, -3],
        [0.58, 0, 0, 1],
        [0.74, 0, 0, 7.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Popsicle as PopsicleIcon };
