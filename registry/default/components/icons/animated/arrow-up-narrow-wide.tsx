"use client";
// Generated from icons/motion/arrow-up-narrow-wide.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUpNarrowWide as ArrowUpNarrowWideStatic } from "@/registry/default/components/icons/arrow-up-narrow-wide";

export const ArrowUpNarrowWide = /* @__PURE__ */ createAnimatedIcon(ArrowUpNarrowWideStatic, {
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
        [0.32, 0, 1, 0, 1, 0.92],
        [0.54, 0, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.08, 0.8],
        [0.16, -0.6],
        [0.24, 0.8],
        [0.32, -0.6, -0.6],
        [0.44, 0, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.1],
        [0.18, 1.2],
        [0.26, -0.6],
        [0.34, 1.2, -0.4],
        [0.46, 0, 0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [13, 12],
      run: [
        [0],
        [0.18],
        [0.26, 0.8],
        [0.36, 0.4, 0.4],
        [0.51, 3.6, -4.4, 24],
        [0.65, 3.4, -2, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
  ],
});
export { ArrowUpNarrowWide as ArrowUpNarrowWideIcon };
