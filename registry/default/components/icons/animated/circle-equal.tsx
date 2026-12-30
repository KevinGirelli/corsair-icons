"use client";
// Generated from icons/motion/circle-equal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleEqual as CircleEqualStatic } from "@/registry/default/components/icons/circle-equal";

export const CircleEqual = /* @__PURE__ */ createAnimatedIcon(CircleEqualStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7, 10],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.75, 1],
        [0.28],
        [0.42, 0, 0, 0, 0.7, 1],
        [0.56],
        [0.76, 0, 0, 0, 0.88, 1],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [17, 14],
      run: [
        [0],
        [0.14],
        [0.28, 0, 0, 0, 0.75, 1],
        [0.42],
        [0.56, 0, 0, 0, 0.7, 1],
        [0.76, 0, 0, 0, 0.88, 1],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, -0.8, 0, -4],
        [0.28, 0.8, 0, 4],
        [0.42, -1, 0, -6],
        [0.56, 1, 0, 6],
        [0.76, 0, 0, 0, 1.06],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { CircleEqual as CircleEqualIcon };
