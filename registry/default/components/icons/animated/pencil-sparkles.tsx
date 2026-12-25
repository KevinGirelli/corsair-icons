"use client";
// Generated from icons/motion/pencil-sparkles.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PencilSparkles as PencilSparklesStatic } from "@/registry/default/components/icons/pencil-sparkles";

export const PencilSparkles = /* @__PURE__ */ createAnimatedIcon(PencilSparklesStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      run: [
        [0],
        [0.1, 1.2, -0.4],
        [0.22, -1.4, 0.4],
        [0.38, 1.8, -0.6],
        [0.5, -1.6, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [5, 6],
      origin: [4, 7],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.4, 0.4, 0],
        [0.5, 0, 0, 0, 0.4, 0.4, 0],
        [0.62, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 7],
      origin: [9, 3],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.4, 0.4, 0],
        [0.56, 0, 0, 0, 0.4, 0.4, 0],
        [0.68, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 4],
      origin: [20, 17],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.4, 0.4, 0],
        [0.62, 0, 0, 0, 0.4, 0.4, 0],
        [0.74, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { PencilSparkles as PencilSparklesIcon };
