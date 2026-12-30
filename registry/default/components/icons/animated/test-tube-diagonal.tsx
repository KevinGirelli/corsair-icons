"use client";
// Generated from icons/motion/test-tube-diagonal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TestTubeDiagonal as TestTubeDiagonalStatic } from "@/registry/default/components/icons/test-tube-diagonal";

export const TestTubeDiagonal = /* @__PURE__ */ createAnimatedIcon(TestTubeDiagonalStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [8, 16],
      run: [
        [0],
        [0.1, 0.9, -0.9],
        [0.2, -0.6, 0.6],
        [0.31, 1.3, -1.3],
        [0.42, -0.8, 0.8],
        [0.6, 1.8, -1.8],
        [0.82, -0.4, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.1, -0.6, 0.6],
        [0.2, 0.5, -0.5],
        [0.31, -0.9, 0.9],
        [0.42, 0.7, -0.7],
        [0.6, 0, 0, 5],
        [0.82, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { TestTubeDiagonal as TestTubeDiagonalIcon };
