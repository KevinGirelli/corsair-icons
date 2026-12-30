"use client";
// Generated from icons/motion/flower-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Flower2 as Flower2Static } from "@/registry/default/components/icons/flower-2";

export const Flower2 = /* @__PURE__ */ createAnimatedIcon(Flower2Static, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 10],
      run: [
        [0],
        [0.15, 0, 0, -7],
        [0.31, 0, 0, 7],
        [0.46, 0, 0, 3],
        [0.63, 0, -0.6, -3],
        [0.8, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3],
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, 0, -3],
        [0.31, 0, 0, 5],
        [0.46, 0, 0, 7],
        [0.63, 0, 0, -6],
        [0.8, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [4],
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, 0, -5],
        [0.31, 0, 0, 3],
        [0.46, 0, 0, -7],
        [0.63, 0, 0, 6],
        [0.8, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Flower2 as Flower2Icon };
