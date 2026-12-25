"use client";
// Generated from icons/motion/squares-exclude.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquaresExclude as SquaresExcludeStatic } from "@/registry/default/components/icons/squares-exclude";

export const SquaresExclude = /* @__PURE__ */ createAnimatedIcon(SquaresExcludeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.14, 0.4, 0.4],
        [0.24, -0.4, -0.4],
        [0.36, 0.4, 0.4],
        [0.54, -1.8, -1.8],
        [0.74, 0.3, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.14, -0.4, -0.4],
        [0.24, 0.4, 0.4],
        [0.36, -0.4, -0.4],
        [0.54, 1.8, 1.8],
        [0.74, -0.3, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { SquaresExclude as SquaresExcludeIcon };
