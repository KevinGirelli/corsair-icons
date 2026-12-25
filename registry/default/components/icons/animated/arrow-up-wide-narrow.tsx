"use client";
// Generated from icons/motion/arrow-up-wide-narrow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUpWideNarrow as ArrowUpWideNarrowStatic } from "@/registry/default/components/icons/arrow-up-wide-narrow";

export const ArrowUpWideNarrow = /* @__PURE__ */ createAnimatedIcon(ArrowUpWideNarrowStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [7, 4],
      run: [
        [0],
        [0.18, 0, 1],
        [0.44, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [16, 12],
      run: [
        [0],
        [0.18, 0, 0.8],
        [0.4, 1.8, -2.8, -9],
        [0.6, 2.5, -0.3, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
    {
      parts: [3],
      origin: [11, 16],
      run: [
        [0],
        [0.1],
        [0.2, 0, 0.8],
        [0.46, 3, -1.5, -8],
        [0.66, 1, -0.2, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
    {
      parts: [4],
      origin: [11, 20],
      run: [
        [0],
        [0.12],
        [0.22, 0, 0.8],
        [0.52, 5, -0.6, -14],
        [0.72, -0.4, 0.4, 8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { ArrowUpWideNarrow as ArrowUpWideNarrowIcon };
