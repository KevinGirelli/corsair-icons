"use client";
// Generated from icons/motion/rows-4.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rows4 as Rows4Static } from "@/registry/default/components/icons/rows-4";

export const Rows4 = /* @__PURE__ */ createAnimatedIcon(Rows4Static, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.14, 0, -1.8],
        [0.24, 0, -1.6],
        [0.38, 0, -3],
        [0.52, 0, -3],
        [0.64, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16, 0, -1],
        [0.23, 0, -1],
        [0.37, 0, -2],
        [0.52, 0, -2],
        [0.62, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.23],
        [0.36, 0, -1],
        [0.52, 0, -1],
        [0.6, 0, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Rows4 as Rows4Icon };
