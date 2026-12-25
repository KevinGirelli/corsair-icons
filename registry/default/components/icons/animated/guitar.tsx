"use client";
// Generated from icons/motion/guitar.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Guitar as GuitarStatic } from "@/registry/default/components/icons/guitar";

export const Guitar = /* @__PURE__ */ createAnimatedIcon(GuitarStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [11.9, 12.1],
      run: [
        [0],
        [0.18, 0, 0, -9],
        [0.4, 0, 0, 7],
        [0.6, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [11.9, 12.1],
      run: [
        [0],
        [0.22, 0, 0, 5],
        [0.44, 0, 0, -7],
        [0.64, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [8, 16],
      run: [
        [0],
        [0.22, -0.4, 0, 5],
        [0.44, 0, 1, -7],
        [0.52, 0.8],
        [0.6, -0.6],
        [0.7, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Guitar as GuitarIcon };
