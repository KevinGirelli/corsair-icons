"use client";
// Generated from icons/motion/copy-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CopyMinus as CopyMinusStatic } from "@/registry/default/components/icons/copy-minus";

export const CopyMinus = /* @__PURE__ */ createAnimatedIcon(CopyMinusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [15, 15],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.4, 1],
        [0.3, 0, 0, 0, 0.25, 1],
        [0.38, 0, 0, 0, 1.2, 1],
        [0.48, 0, 0, 0, 0.7, 1],
        [0.58, 0, 0, 0, 1.2, 1],
        [0.68, 0, 0, 0, 0.25, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16, -1.1, -1.1],
        [0.3, 0.75, 0.75],
        [0.31, 0.75, 0.75, 0, 1, 1, 0],
        [0.64, 0.75, 0.75],
        [0.76, -1.6, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [15, 15],
      run: [
        [0],
        [0.28],
        [0.38, 0, 0, 0, 1.08],
        [0.48, 0, 0, 0, 1.07, 0.98],
        [0.58, 0, 0, 0, 1.08],
        [0.7, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CopyMinus as CopyMinusIcon };
