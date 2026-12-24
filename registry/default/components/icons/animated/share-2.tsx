"use client";
// Generated from icons/motion/share-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Share2 as Share2Static } from "@/registry/default/components/icons/share-2";

export const Share2 = /* @__PURE__ */ createAnimatedIcon(Share2Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [6, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.8],
        [0.28, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [8.59, 10.49],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.22, 0, 0, 0, 0.15, 0.15, 0],
        [0.24, 0, 0, 0, 0.2],
        [0.42],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [8.59, 13.51],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.15, 0.15, 0],
        [0.34, 0, 0, 0, 0.2],
        [0.52],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0],
      origin: [18, 5],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.78],
        [0.36, 0, 0, 0, 0.78],
        [0.52, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [18, 19],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.78],
        [0.46, 0, 0, 0, 0.78],
        [0.62, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Share2 as Share2Icon };
