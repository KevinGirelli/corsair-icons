"use client";
// Generated from icons/motion/align-horizontal-distribute-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignHorizontalDistributeEnd as AlignHorizontalDistributeEndStatic } from "@/registry/default/components/icons/align-horizontal-distribute-end";

export const AlignHorizontalDistributeEnd = /* @__PURE__ */ createAnimatedIcon(AlignHorizontalDistributeEndStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [10, 2],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.28],
        [0.24, 0, 0, 0, 1, 0.28],
        [0.38, 0, 0, 0, 1, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [3],
      origin: [20, 2],
      run: [
        [0],
        [0.06],
        [0.2, 0, 0, 0, 1, 0.32],
        [0.42, 0, 0, 0, 1, 0.32],
        [0.56, 0, 0, 0, 1, 1.06],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.36],
        [0.5, 0, -1.8],
        [0.64, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.54],
        [0.66, 0, -2.4],
        [0.8, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { AlignHorizontalDistributeEnd as AlignHorizontalDistributeEndIcon };
