"use client";
// Generated from icons/motion/blocks.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Blocks as BlocksStatic } from "@/registry/default/components/icons/blocks";

export const Blocks = /* @__PURE__ */ createAnimatedIcon(BlocksStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [18, 10],
      run: [
        [0],
        [0.13, 0, -0.2, -9],
        [0.26, 0, -0.2, 9],
        [0.38, 0, -0.1, -7],
        [0.52, 0, -1.8, 10],
        [0.66, 0, 0.7, 0, 1.08, 0.88],
        [0.81, 0, -0.3, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [0],
      origin: [10, 22],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.96],
        [0.26, 0, 0, 0, 1, 0.95],
        [0.38, 0, 0, 0, 1, 0.96],
        [0.54, 0, 0, 0, 0.99, 1.03],
        [0.68, 0, 0, 0, 1.03, 0.89],
        [0.82, 0, 0, 0, 1, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
  ],
});
export { Blocks as BlocksIcon };
