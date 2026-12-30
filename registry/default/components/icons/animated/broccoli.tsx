"use client";
// Generated from icons/motion/broccoli.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Broccoli as BroccoliStatic } from "@/registry/default/components/icons/broccoli";

export const Broccoli = /* @__PURE__ */ createAnimatedIcon(BroccoliStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 5],
        [0.22, 0, 0, -3],
        [0.33, 0, 0, 8],
        [0.44, 0, 0, -5],
        [0.57, 0, 0, -10],
        [0.73, 0, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, -0.5, 0.5],
        [0.22],
        [0.33, -0.7, 0.7],
        [0.44],
        [0.57, 0, 0, 0, 0.95],
        [0.73, 0.7, -0.8, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Broccoli as BroccoliIcon };
