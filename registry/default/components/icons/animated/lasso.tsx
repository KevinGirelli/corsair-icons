"use client";
// Generated from icons/motion/lasso.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Lasso as LassoStatic } from "@/registry/default/components/icons/lasso";

export const Lasso = /* @__PURE__ */ createAnimatedIcon(LassoStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5, 16],
      run: [
        [0],
        [0.22, 0, 0, -7, 0.96, 1],
        [0.48, 0, 0, 6, 1, 0.86],
        [0.7, 0, 0, -4, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [5, 18],
      run: [
        [0],
        [0.28, 0, 0, 14],
        [0.56, 0, 0, -16],
        [0.78, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Lasso as LassoIcon };
