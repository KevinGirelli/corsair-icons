"use client";
// Generated from icons/motion/arrow-down-narrow-wide.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDownNarrowWide as ArrowDownNarrowWideStatic } from "@/registry/default/components/icons/arrow-down-narrow-wide";

export const ArrowDownNarrowWide = /* @__PURE__ */ createAnimatedIcon(ArrowDownNarrowWideStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [7, 20],
      run: [
        [0],
        [0.18, 0, -0.5],
        [0.34, 0, 2.1, 0, 1, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [11, 4],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.7, 1],
        [0.24, 0, 0, 0, 0.7, 1],
        [0.36, 0, 0, 0, 1.45, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [3],
      origin: [11, 8],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.42, 1],
        [0.36, 0, 0, 0, 0.42, 1],
        [0.5, 0, 0, 0, 1.28, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [4],
      origin: [11, 12],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.3, 1],
        [0.48, 0, 0, 0, 0.3, 1],
        [0.64, 0, 0, 0, 1.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { ArrowDownNarrowWide as ArrowDownNarrowWideIcon };
