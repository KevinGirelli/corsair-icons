"use client";
// Generated from icons/motion/align-vertical-distribute-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignVerticalDistributeEnd as AlignVerticalDistributeEndStatic } from "@/registry/default/components/icons/align-vertical-distribute-end";

export const AlignVerticalDistributeEnd = /* @__PURE__ */ createAnimatedIcon(AlignVerticalDistributeEndStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.08, -0.8],
        [0.24, 2.8],
        [0.42, 2.8],
        [0.66, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.12],
        [0.26, 1.1, 0, 2],
        [0.44, -0.4, 0, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.14],
        [0.22, 0.8],
        [0.38, -2.8],
        [0.54, -2.8],
        [0.76, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.26],
        [0.4, -1.2, 0, -3],
        [0.58, 0.4, 0, 1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { AlignVerticalDistributeEnd as AlignVerticalDistributeEndIcon };
