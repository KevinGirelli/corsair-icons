"use client";
// Generated from icons/motion/align-horizontal-space-between.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignHorizontalSpaceBetween as AlignHorizontalSpaceBetweenStatic } from "@/registry/default/components/icons/align-horizontal-space-between";

export const AlignHorizontalSpaceBetween = /* @__PURE__ */ createAnimatedIcon(AlignHorizontalSpaceBetweenStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.1, 0.8, -1.6],
        [0.2, 1.2],
        [0.36, 1.2],
        [0.47, 0.7, -1.6],
        [0.58, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.1, -0.8, -1.6],
        [0.2, -1.2],
        [0.36, -1.2],
        [0.47, -0.7, -1.6],
        [0.58, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.56],
        [0.66, -1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.56],
        [0.66, 1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { AlignHorizontalSpaceBetween as AlignHorizontalSpaceBetweenIcon };
