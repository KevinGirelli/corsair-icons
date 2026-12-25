"use client";
// Generated from icons/motion/arrow-up-z-a.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUpZA as ArrowUpZAStatic } from "@/registry/default/components/icons/arrow-up-z-a";

export const ArrowUpZA = /* @__PURE__ */ createAnimatedIcon(ArrowUpZAStatic, {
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
        [0.26, 0, 1.8, 0, 1, 0.94],
        [0.44, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [3, 4],
      origin: [17.5, 20],
      run: [
        [0],
        [0.09, 0, 0, 7, 1, 0.94],
        [0.18, 0, 0, -7, 1, 0.88],
        [0.27, 0, 0, 5, 1, 0.82],
        [0.45, 0, -2],
        [0.62, 0, 0, 0, 1, 0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
    {
      parts: [2],
      origin: [17.5, 4],
      run: [
        [0],
        [0.31],
        [0.42, 0, 0, 0, 1, 0.81],
        [0.48, 0, 0, 0, 1, 0.81],
        [0.6, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { ArrowUpZA as ArrowUpZAIcon };
