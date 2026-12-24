"use client";
// Generated from icons/motion/bug.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bug as BugStatic } from "@/registry/default/components/icons/bug";

export const Bug = /* @__PURE__ */ createAnimatedIcon(BugStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 14],
      run: [
        [0],
        [0.16, 0, -0.5, 3],
        [0.36, 0, -1.1, -3.5],
        [0.56, 0, -1.1, 3],
        [0.76, 0, -0.4, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [4, 8, 3],
      run: [
        [0],
        [0.16, 0, -1.3],
        [0.36, 0, 1.3],
        [0.56, 0, -1.2],
        [0.76, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [7, 5, 6],
      run: [
        [0],
        [0.16, 0, 1.3],
        [0.36, 0, -1.3],
        [0.56, 0, 1.2],
        [0.76, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [14.12, 3.88],
      run: [
        [0],
        [0.2, 0, 0, 20],
        [0.42, 0, 0, -14],
        [0.64, 0, 0, 12],
        [0.82, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [9],
      origin: [9.88, 3.88],
      run: [
        [0],
        [0.2, 0, 0, -20],
        [0.42, 0, 0, 14],
        [0.64, 0, 0, -12],
        [0.82, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Bug as BugIcon };
