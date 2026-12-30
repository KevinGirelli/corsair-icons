"use client";
// Generated from icons/motion/hash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hash as HashStatic } from "@/registry/default/components/icons/hash";

export const Hash = /* @__PURE__ */ createAnimatedIcon(HashStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 9],
      run: [
        [0],
        [0.14, -1.3],
        [0.42, 1.3],
        [0.58],
        [0.76, -1],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.14],
        [0.28, 1.3],
        [0.56, -1.3],
        [0.76, 1],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [9, 12],
      run: [
        [0],
        [0.28],
        [0.42, -0.13, 1.2],
        [0.58],
        [0.76, 0, 0, 0, 1, 1.06],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [3],
      origin: [15, 12],
      run: [
        [0],
        [0.14],
        [0.42],
        [0.56, 0.13, -1.2],
        [0.76, 0, 0, 0, 1, 1.06],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.56],
        [0.76, 0, 0, 8, 0.95],
        [0.91, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { Hash as HashIcon };
