"use client";
// Generated from icons/motion/square-dashed-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDashedX as SquareDashedXStatic } from "@/registry/default/components/icons/square-dashed-x";

export const SquareDashedX = /* @__PURE__ */ createAnimatedIcon(SquareDashedXStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 12],
      run: [
        [0],
        [0.24, 1.05],
        [0.4, 1.05],
        [0.62, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3, 5],
      run: [
        [0],
        [0.24, 0, 1.05],
        [0.4, 0, 1.05],
        [0.62, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 11],
      run: [
        [0],
        [0.24, -1.05],
        [0.4, -1.05],
        [0.62, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [6, 7],
      run: [
        [0],
        [0.24, 0, -1.05],
        [0.4, 0, -1.05],
        [0.62, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [10, 13],
      origin: [12, 12],
      run: [
        [0],
        [0.2],
        [0.34, 0, 0, 20],
        [0.5, 0, 0, -17],
        [0.66, 0, 0, 9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { SquareDashedX as SquareDashedXIcon };
