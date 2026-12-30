"use client";
// Generated from icons/motion/snail.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Snail as SnailStatic } from "@/registry/default/components/icons/snail";

export const Snail = /* @__PURE__ */ createAnimatedIcon(SnailStatic, {
  duration: 1500,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [19.1, 5.2],
      run: [
        [0],
        [0.11, 0, 0, -7],
        [0.25, 0, 0, 4],
        [0.39, 0, 0, -9],
        [0.53, 0, 0, 4],
        [0.67, 0, 0, 10],
        [0.84, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [4],
      origin: [20.9, 5.2],
      run: [
        [0],
        [0.11, 0, 0, 5],
        [0.25, 0, 0, -3],
        [0.39, 0, 0, 8],
        [0.53, 0, 0, -4],
        [0.67, 0, 0, -10],
        [0.84, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [10, 13],
      run: [
        [0],
        [0.11, 0, 0, -3],
        [0.25, 0, 0, -1],
        [0.39, 0, 0, -5],
        [0.53, 0, 0, -2],
        [0.67, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, -0.3],
        [0.25, 0.5],
        [0.39, 0.4, 0.1],
        [0.53, 1.1],
        [0.67, 1, 0.4],
        [0.84, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Snail as SnailIcon };
