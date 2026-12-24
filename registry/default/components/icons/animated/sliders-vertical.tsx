"use client";
// Generated from icons/motion/sliders-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SlidersVertical as SlidersVerticalStatic } from "@/registry/default/components/icons/sliders-vertical";

export const SlidersVertical = /* @__PURE__ */ createAnimatedIcon(SlidersVerticalStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [6],
      run: [
        [0],
        [0.2184, 0, -3.4],
        [0.4872, 0, 2.6],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.08],
        [0.2984, 0, 3.4],
        [0.5672, 0, -2.6],
        [0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.16],
        [0.3784, 0, -3.4],
        [0.6472, 0, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { SlidersVertical as SlidersVerticalIcon };
