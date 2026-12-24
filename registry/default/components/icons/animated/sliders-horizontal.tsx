"use client";
// Generated from icons/motion/sliders-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SlidersHorizontal as SlidersHorizontalStatic } from "@/registry/default/components/icons/sliders-horizontal";

export const SlidersHorizontal = /* @__PURE__ */ createAnimatedIcon(SlidersHorizontalStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.3116, 4.4],
        [0.41, 4.4],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [7],
      run: [
        [0],
        [0.09],
        [0.4016, -3.6],
        [0.5, -3.6],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.18],
        [0.4916, 3.6],
        [0.59, 3.6],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { SlidersHorizontal as SlidersHorizontalIcon };
