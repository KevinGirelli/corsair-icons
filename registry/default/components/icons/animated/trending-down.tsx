"use client";
// Generated from icons/motion/trending-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrendingDown as TrendingDownStatic } from "@/registry/default/components/icons/trending-down";

export const TrendingDown = /* @__PURE__ */ createAnimatedIcon(TrendingDownStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [2, 7],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.13, 0, 0, 0, 0.15, 0.15, 0],
        [0.15, 0, 0, 0, 0.2],
        [0.27],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [8.5, 13.5],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.25, 0, 0, 0, 0.15, 0.15, 0],
        [0.27, 0, 0, 0, 0.2],
        [0.37],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [13.5, 8.5],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.35, 0, 0, 0, 0.15, 0.15, 0],
        [0.37, 0, 0, 0, 0.2],
        [0.54, 0, 0, 0, 1.16],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", 0.5],
    },
    {
      parts: [0],
      origin: [22, 17],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.46, -3.4, -3.4, 0, 0.5, 0.5, 0],
        [0.54, 1.36, 1.36],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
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
      { d: "M22 17L13.5 8.5", opacity: "0" },
    ],
    [
      "path",
      { d: "M13.5 8.5L8.5 13.5", opacity: "0" },
    ],
    [
      "path",
      { d: "M8.5 13.5L2 7", opacity: "0" },
    ],
  ],
});
export { TrendingDown as TrendingDownIcon };
