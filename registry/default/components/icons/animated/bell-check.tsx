"use client";
// Generated from icons/motion/bell-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BellCheck as BellCheckStatic } from "@/registry/default/components/icons/bell-check";

export const BellCheck = /* @__PURE__ */ createAnimatedIcon(BellCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [12, 2],
      run: [
        [0],
        [0.14, 0, 0, -13],
        [0.32, 0, 0, 9],
        [0.48],
        [0.66, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.2, 0, 0, -16],
        [0.38, 0, 0, 11],
        [0.52],
        [0.7, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [15, 8],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.42, 0, 0, 0, 0.15, 0.15, 0],
        [0.44, 0, 0, 0, 0.2],
        [0.52],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [5],
      origin: [17, 10],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.52, 0, 0, 0, 0.15, 0.15, 0],
        [0.54, 0, 0, 0, 0.2],
        [0.66],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M15 8 17 10", opacity: "0" },
    ],
    [
      "path",
      { d: "M17 10 21 6", opacity: "0" },
    ],
  ],
});
export { BellCheck as BellCheckIcon };
