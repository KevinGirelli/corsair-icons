"use client";
// Generated from icons/motion/shrink.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shrink as ShrinkStatic } from "@/registry/default/components/icons/shrink";

export const Shrink = /* @__PURE__ */ createAnimatedIcon(ShrinkStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [15, 15],
      run: [
        [0],
        [0.22, 1.6, 1.6],
        [0.42, -1.3, -1.3],
        [0.5, -1.3, -1.3, 0, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [9, 15],
      run: [
        [0],
        [0.22, -1.6, 1.6],
        [0.42, 1.3, -1.3],
        [0.5, 1.3, -1.3, 0, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [15, 9],
      run: [
        [0],
        [0.22, 1.6, -1.6],
        [0.42, -1.3, 1.3],
        [0.5, -1.3, 1.3, 0, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [3],
      origin: [9, 9],
      run: [
        [0],
        [0.22, -1.6, -1.6],
        [0.42, 1.3, 1.3],
        [0.5, 1.3, 1.3, 0, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { Shrink as ShrinkIcon };
