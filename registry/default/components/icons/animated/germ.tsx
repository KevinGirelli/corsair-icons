"use client";
// Generated from icons/motion/germ.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Germ as GermStatic } from "@/registry/default/components/icons/germ";

export const Germ = /* @__PURE__ */ createAnimatedIcon(GermStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 3, 4, 5, 6, 7, 9, 10],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 3, 1.04, 0.96],
        [0.29, 0, 0, -2, 0.98, 1.03],
        [0.44, 0, 0, 4, 1.03, 0.96],
        [0.58, 0, 0, -2, 0.98, 1.03],
        [0.75, 0, 0, -7, 0.95],
        [0.89, 0, 0, 2, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [11],
      origin: [15, 9],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.9],
        [0.29],
        [0.44, 0, 0, 0, 0.88],
        [0.58],
        [0.75, 0, 0, 0, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 8],
      origin: [11, 15.5],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 1, 0.4],
        [0.32],
        [0.5, 0, 0, 0, 1, 1, 0.4],
        [0.62],
        [0.75, 0, 0, 0, 1, 1, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Germ as GermIcon };
