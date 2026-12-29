"use client";
// Generated from icons/motion/square-code.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareCode as SquareCodeStatic } from "@/registry/default/components/icons/square-code";

export const SquareCode = /* @__PURE__ */ createAnimatedIcon(SquareCodeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [7, 12],
      run: [
        [0],
        [0.12, -0.65, 0, 0, 1, 1.08],
        [0.24, 0.4],
        [0.36, 0.3],
        [0.49, -0.6, 0, 0, 0.94, 1.1],
        [0.65, -1.6, 0, 0, 1, 1.05],
        [0.8, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [17, 12],
      run: [
        [0],
        [0.12, -0.4],
        [0.24, 0.65, 0, 0, 1, 1.08],
        [0.36, -0.3],
        [0.49, 0.6, 0, 0, 0.94, 1.1],
        [0.65, 1.6, 0, 0, 1, 1.05],
        [0.8, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.36],
        [0.49, 0, 0, 0, 0.98, 1.02],
        [0.65, 0, 0, 0, 1.14, 0.94],
        [0.8, 0, 0, 0, 0.98, 1.01],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { SquareCode as SquareCodeIcon };
