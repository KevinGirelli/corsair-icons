"use client";
// Generated from icons/motion/combine.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Combine as CombineStatic } from "@/registry/default/components/icons/combine";

export const Combine = /* @__PURE__ */ createAnimatedIcon(CombineStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.176, -1.4],
        [0.32, -1.4],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.208, -2.8],
        [0.32, -2.8],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 3],
      run: [
        [0],
        [0.14],
        [0.292, -1.2],
        [0.52, 0.7],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [17.5, 17.5],
      run: [
        [0],
        [0.1],
        [0.37, 0.6, 0, 0, 0.72],
        [0.658, 0.9, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Combine as CombineIcon };
