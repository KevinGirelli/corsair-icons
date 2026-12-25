"use client";
// Generated from icons/motion/align-center-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignCenterHorizontal as AlignCenterHorizontalStatic } from "@/registry/default/components/icons/align-center-horizontal";

export const AlignCenterHorizontal = /* @__PURE__ */ createAnimatedIcon(AlignCenterHorizontalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.1, 1, 0],
        [0.28, 0, 0, 0, 0.1, 1],
        [0.6, 0, 0, 0, 1.05, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18, 0, -2.4],
        [0.4, 0, -2.4],
        [0.54, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.18, 0, 2.4],
        [0.4, 0, 2.4],
        [0.54, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.06],
        [0.26, 0, -2.8],
        [0.52, 0, -2.8],
        [0.66, 0, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.06],
        [0.26, 0, 2.8],
        [0.52, 0, 2.8],
        [0.66, 0, -0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { AlignCenterHorizontal as AlignCenterHorizontalIcon };
