"use client";
// Generated from icons/motion/diff.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Diff as DiffStatic } from "@/registry/default/components/icons/diff";

export const Diff = /* @__PURE__ */ createAnimatedIcon(DiffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 17],
      run: [
        [0],
        [0.12, 1.6, 0, -9],
        [0.24, 0.2, 0, 7],
        [0.37, -1.8, 0, 13],
        [0.5, 0.8, 0, -12],
        [0.64, 0.8, 1.2, -4],
        [0.79, 0, -0.6, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0.505, 0.086, 5],
        [0.24, 1.053, 0.052, -9],
        [0.37, -0.225, 0.179, -7],
        [0.5, -0.655, 0.153, 10],
        [0.64, 0.312, 1.217, 4],
        [0.79, 0.366, -0.59, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.58],
        [0.68, 0, 1],
        [0.82, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Diff as DiffIcon };
