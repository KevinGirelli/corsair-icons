"use client";
// Generated from icons/motion/split.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Split as SplitStatic } from "@/registry/default/components/icons/split";

export const Split = /* @__PURE__ */ createAnimatedIcon(SplitStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.76, 0.89],
        [0.52, 0, 0, 0, 1.12, 1.055],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.26, 2.16, 2.09],
        [0.52, -1.08, -1.045],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [15, 9],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.65],
        [0.52, 0, 0, 0, 1.17],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.26, -2.1, 2.1],
        [0.52, 1.02, -1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Split as SplitIcon };
