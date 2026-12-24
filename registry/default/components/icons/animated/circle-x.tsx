"use client";
// Generated from icons/motion/circle-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleX as CircleXStatic } from "@/registry/default/components/icons/circle-x";

export const CircleX = /* @__PURE__ */ createAnimatedIcon(CircleXStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [15, 9],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 0.15, 0],
        [0.12, 0, 0, 0, 0.2],
        [0.24],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [9, 9],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.15, 0.15, 0],
        [0.34, 0, 0, 0, 0.2],
        [0.46],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.16],
        [0.27, -1.1, 1.1],
        [0.4],
        [0.5, 1.1, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CircleX as CircleXIcon };
