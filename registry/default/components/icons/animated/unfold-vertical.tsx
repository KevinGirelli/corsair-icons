"use client";
// Generated from icons/motion/unfold-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UnfoldVertical as UnfoldVerticalStatic } from "@/registry/default/components/icons/unfold-vertical";

export const UnfoldVertical = /* @__PURE__ */ createAnimatedIcon(UnfoldVerticalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 8],
      run: [
        [0],
        [0.24, 0, 0.6, 0, 1, 0.567],
        [0.5, 0, -0.4, 0, 1, 1.117],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [7],
      origin: [12, 2],
      run: [
        [0],
        [0.24, 0, 3.2, 0, 0.86, 1],
        [0.5, 0, -1.1, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 16],
      run: [
        [0],
        [0.24, 0, -0.6, 0, 1, 0.567],
        [0.5, 0, 0.4, 0, 1, 1.117],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [6],
      origin: [12, 22],
      run: [
        [0],
        [0.24, 0, -3.2, 0, 0.86, 1],
        [0.5, 0, 1.1, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2, 3, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.86, 1],
        [0.5, 0, 0, 0, 1.06, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { UnfoldVertical as UnfoldVerticalIcon };
