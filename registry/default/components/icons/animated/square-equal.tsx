"use client";
// Generated from icons/motion/square-equal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareEqual as SquareEqualStatic } from "@/registry/default/components/icons/square-equal";

export const SquareEqual = /* @__PURE__ */ createAnimatedIcon(SquareEqualStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.06, 1],
        [0.26, 0, 0, 0, 0.75, 1],
        [0.41, 0, 0, 0, 1.05, 1],
        [0.56, 0, 0, 0, 0.75, 1],
        [0.75, 0, 0, 0, 1.07, 1],
        [0.9, 0, 0, 0, 0.92, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [12, 14],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.06, 1],
        [0.26, 0, 0, 0, 0.75, 1],
        [0.41, 0, 0, 0, 0.7, 1],
        [0.56, 0, 0, 0, 1.05, 1],
        [0.75, 0, 0, 0, 1.07, 1],
        [0.9, 0, 0, 0, 0.92, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.03],
        [0.26, 0, 0, 0, 0.97],
        [0.41, 0, 0, -5],
        [0.56, 0, 0, 5],
        [0.75, 0, -1, 0, 1.03],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareEqual as SquareEqualIcon };
