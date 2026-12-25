"use client";
// Generated from icons/motion/square-pi.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquarePi as SquarePiStatic } from "@/registry/default/components/icons/square-pi";

export const SquarePi = /* @__PURE__ */ createAnimatedIcon(SquarePiStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.3, 0, 2],
        [0.48, 0, 2],
        [0.62, 0, -1],
        [0.76, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [10, 7],
      run: [
        [0],
        [0.3, 0, 2, 14, 1, 0.81],
        [0.48, 0, 2, 14, 1, 0.81],
        [0.62, 0, -1],
        [0.76, 0, 0.4, 0, 1, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [14, 7],
      run: [
        [0],
        [0.3, 0, 2, -9, 1, 0.81],
        [0.48, 0, 2, -9, 1, 0.81],
        [0.62, 0, -1],
        [0.76, 0, 0.4, 0, 1, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2],
        [0.34, 0, 1.1],
        [0.48, 0, 0.6],
        [0.62, 0, -0.8],
        [1],
      ],
      easing: ["linear", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { SquarePi as SquarePiIcon };
