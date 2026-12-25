"use client";
// Generated from icons/motion/grid-3x2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Grid3x2 as Grid3x2Static } from "@/registry/default/components/icons/grid-3x2";

export const Grid3x2 = /* @__PURE__ */ createAnimatedIcon(Grid3x2Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [3, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.03, 1],
        [0.36, 0, 0, 0, 0.03, 1],
        [0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.4],
        [0.5, 1.7],
        [0.64, -0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.48],
        [0.58, 1.7],
        [0.74, -0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Grid3x2 as Grid3x2Icon };
