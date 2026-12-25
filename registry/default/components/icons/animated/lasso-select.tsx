"use client";
// Generated from icons/motion/lasso-select.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LassoSelect as LassoSelectStatic } from "@/registry/default/components/icons/lasso-select";

export const LassoSelect = /* @__PURE__ */ createAnimatedIcon(LassoSelectStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [18, 17],
      run: [
        [0],
        [0.14, 1.8, 1.6],
        [0.24, 1.2, 1],
        [0.36, 2.2, 1.9],
        [0.52, -1.6, -1.4, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 3],
      origin: [5, 16],
      run: [
        [0],
        [0.18, 0.9, 0, 3],
        [0.26, 0.6, 0, 2],
        [0.38, 1.2, 0, 4],
        [0.54, -0.8, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [5, 16],
      run: [
        [0],
        [0.18, 0.8, 0, 6],
        [0.26, 0.5, 0, 5],
        [0.38, 1.1, 0, 9],
        [0.54, -0.9, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { LassoSelect as LassoSelectIcon };
