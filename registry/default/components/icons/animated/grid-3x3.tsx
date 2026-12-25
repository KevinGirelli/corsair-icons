"use client";
// Generated from icons/motion/grid-3x3.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Grid3x3 as Grid3x3Static } from "@/registry/default/components/icons/grid-3x3";

export const Grid3x3 = /* @__PURE__ */ createAnimatedIcon(Grid3x3Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 3],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0],
        [0.252, 0, 0, 0, 1, 0.03, 0],
        [0.264, 0, 0, 0, 1, 0.03],
        [0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)"],
    },
    {
      parts: [4],
      origin: [12, 3],
      run: [
        [0],
        [0.13],
        [0.25, 0, 0, 0, 1, 1, 0],
        [0.382, 0, 0, 0, 1, 0.03, 0],
        [0.394, 0, 0, 0, 1, 0.03],
        [0.73],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)"],
    },
    {
      parts: [1],
      origin: [3, 12],
      run: [
        [0],
        [0.1218, 0, 0, 0, 1, 1, 0],
        [0.522, 0, 0, 0, 0.03, 1, 0],
        [0.5394, 0, 0, 0, 0.03, 1],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)"],
    },
    {
      parts: [2],
      origin: [3, 12],
      run: [
        [0],
        [0.13],
        [0.2518, 0, 0, 0, 1, 1, 0],
        [0.652, 0, 0, 0, 0.03, 1, 0],
        [0.6694, 0, 0, 0, 0.03, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)"],
    },
  ],
});
export { Grid3x3 as Grid3x3Icon };
