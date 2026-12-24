"use client";
// Generated from icons/motion/unfold-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UnfoldHorizontal as UnfoldHorizontalStatic } from "@/registry/default/components/icons/unfold-horizontal";

export const UnfoldHorizontal = /* @__PURE__ */ createAnimatedIcon(UnfoldHorizontalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [8, 12],
      run: [
        [0],
        [0.24, 0.6, 0, 0, 0.567, 1],
        [0.5, -0.4, 0, 0, 1.117, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [7],
      origin: [2, 12],
      run: [
        [0],
        [0.24, 3.2, 0, 0, 1, 0.86],
        [0.5, -1.1, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [16, 12],
      run: [
        [0],
        [0.24, -0.6, 0, 0, 0.567, 1],
        [0.5, 0.4, 0, 0, 1.117, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [6],
      origin: [22, 12],
      run: [
        [0],
        [0.24, -3.2, 0, 0, 1, 0.86],
        [0.5, 1.1, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2, 3, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 0.86],
        [0.5, 0, 0, 0, 1, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { UnfoldHorizontal as UnfoldHorizontalIcon };
