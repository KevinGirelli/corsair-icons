"use client";
// Generated from icons/motion/square-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareX as SquareXStatic } from "@/registry/default/components/icons/square-x";

export const SquareX = /* @__PURE__ */ createAnimatedIcon(SquareXStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.18, -2.8],
        [0.44, 2.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.14],
        [0.24, -1.2],
        [0.38, -0.2],
        [0.5, 1.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SquareX as SquareXIcon };
