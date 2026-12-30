"use client";
// Generated from icons/motion/square-exclamation-point.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareExclamationPoint as SquareExclamationPointStatic } from "@/registry/default/components/icons/square-exclamation-point";

export const SquareExclamationPoint = /* @__PURE__ */ createAnimatedIcon(SquareExclamationPointStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.15],
        [0.27, 0, 0, 0, 1, 0.7],
        [0.41, 0, 0, 0, 1, 1.12],
        [0.55, 0, 0, 0, 1, 0.7],
        [0.74, 0, 0, 0, 1, 1.12],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [12, 16],
      run: [
        [0],
        [0.13],
        [0.27, 0, 0, 0, 1.2],
        [0.41, 0, 0, 0, 0.8],
        [0.55, 0, 0, 0, 1.25],
        [0.74, 0, 0.3],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, -1],
        [0.27, 0.8],
        [0.41, -0.8],
        [0.55, 0.8],
        [0.74, 0, 0, 7],
        [0.9, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareExclamationPoint as SquareExclamationPointIcon };
