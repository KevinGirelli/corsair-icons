"use client";
// Generated from icons/motion/fold-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FoldVertical as FoldVerticalStatic } from "@/registry/default/components/icons/fold-vertical";

export const FoldVertical = /* @__PURE__ */ createAnimatedIcon(FoldVerticalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 2],
      run: [
        [0],
        [0.2, 0, -0.8, 0, 1, 0.767],
        [0.42, 0, 1.6, 0, 1, 0.95],
        [0.56, 0, 1.6, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [7],
      origin: [12, 8],
      run: [
        [0],
        [0.2, 0, -2.2, 0, 1.06, 1],
        [0.42, 0, 1.3, 0, 0.92, 1],
        [0.56, 0, 1.3, 0, 0.92, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.2, 0, 0.8, 0, 1, 0.767],
        [0.42, 0, -1.6, 0, 1, 0.95],
        [0.56, 0, -1.6, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [6],
      origin: [12, 16],
      run: [
        [0],
        [0.2, 0, 2.2, 0, 1.06, 1],
        [0.42, 0, -1.3, 0, 0.92, 1],
        [0.56, 0, -1.3, 0, 0.92, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2, 3, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.34],
        [0.5, 0, 0, 0, 0.88, 1],
        [0.58, 0, 0, 0, 0.88, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FoldVertical as FoldVerticalIcon };
