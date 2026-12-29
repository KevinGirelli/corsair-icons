"use client";
// Generated from icons/motion/bus-front.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BusFront as BusFrontStatic } from "@/registry/default/components/icons/bus-front";

export const BusFront = /* @__PURE__ */ createAnimatedIcon(BusFrontStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.15, 0, 0, 0, 1, 0.97],
        [0.28, 0, 0, 0, 1.01, 0.95],
        [0.4, 0, 0, 0, 1.02, 0.92],
        [0.6, 0, 0, 0, 0.96, 1.07],
        [0.78, 0, 0, 0, 1.02, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [5],
      origin: [8, 15],
      run: [
        [0],
        [0.1, 0, -0.8, 0, 1.1],
        [0.22, 0, 0.2, 0, 0.9],
        [0.4, 0, 0.5, 0, 0.9],
        [0.6, 0, -0.8, 0, 1.1],
        [0.79, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [6],
      origin: [16, 15],
      run: [
        [0],
        [0.12],
        [0.24, 0, -0.8, 0, 1.1],
        [0.4, 0, 0.5, 0, 0.9],
        [0.62, 0, -0.8, 0, 1.1],
        [0.81, 0, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [4, 6],
      run: [
        [0],
        [0.4, 0, 0, -6],
        [0.6, 0, -0.5, 8],
        [0.78, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [2],
      origin: [20, 6],
      run: [
        [0],
        [0.4, 0, 0, 6],
        [0.6, 0, -0.5, -8],
        [0.78, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { BusFront as BusFrontIcon };
