"use client";
// Generated from icons/motion/copy-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CopyX as CopyXStatic } from "@/registry/default/components/icons/copy-x";

export const CopyX = /* @__PURE__ */ createAnimatedIcon(CopyXStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.14, 1.3, 1.3],
        [0.28, -0.45, -0.45],
        [0.42, 1.2, 1.2],
        [0.55, -0.45, -0.45],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.14, -1.3, -1.3],
        [0.28, 0.45, 0.45],
        [0.42, -1.2, -1.2],
        [0.55, 0.45, 0.45],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [15, 15],
      run: [
        [0],
        [0.14, 1.3, 1.3],
        [0.28, -0.45, -0.45, -20],
        [0.42, 1.2, 1.2, -4],
        [0.55, -0.45, -0.45, 20],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { CopyX as CopyXIcon };
