"use client";
// Generated from icons/motion/dices.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dices as DicesStatic } from "@/registry/default/components/icons/dices";

export const Dices = /* @__PURE__ */ createAnimatedIcon(DicesStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 3],
      origin: [8, 16],
      run: [
        [0],
        [0.11, 0, 0, -7],
        [0.23, 0, 0, 8],
        [0.35, 0, 0, -9],
        [0.47, 0, 0, 7],
        [0.68, -0.7, 0.7, -10],
        [0.84, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 4, 5],
      origin: [16, 8],
      run: [
        [0],
        [0.17, 0, 0, 3],
        [0.29, 0, 0, -4],
        [0.41, 0, 0, 4],
        [0.53, 0, 0, -3],
        [0.72, 0.8, -0.8, 10],
        [0.88, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.23, 0, -0.6],
        [0.47, 0, -0.8],
        [0.68, 0, 1],
        [0.84, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Dices as DicesIcon };
