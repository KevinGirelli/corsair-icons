"use client";
// Generated from icons/motion/text-initial.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextInitial as TextInitialStatic } from "@/registry/default/components/icons/text-initial";

export const TextInitial = /* @__PURE__ */ createAnimatedIcon(TextInitialStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [3, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.9],
        [0.34, 0, 0, 0, 1.18],
        [0.44, 0, 0, 0, 1.14],
        [0.56, 0, 0, 0, 1.18],
        [0.74, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [21, 5],
      run: [
        [0],
        [0.16],
        [0.34, 0, 0, 0, 0.5, 1],
        [0.56, 0, 0, 0, 0.55, 1],
        [0.74, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [21, 12],
      run: [
        [0],
        [0.2],
        [0.38, 0, 0, 0, 0.5, 1],
        [0.6, 0, 0, 0, 0.55, 1],
        [0.78, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.2],
        [0.36, 0, 1.5],
        [0.56, 0, 1.2],
        [0.74, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { TextInitial as TextInitialIcon };
