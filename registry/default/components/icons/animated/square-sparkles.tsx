"use client";
// Generated from icons/motion/square-sparkles.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareSparkles as SquareSparklesStatic } from "@/registry/default/components/icons/square-sparkles";

export const SquareSparkles = /* @__PURE__ */ createAnimatedIcon(SquareSparklesStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [16, 8],
      run: [
        [0, 0, 0, -90],
        [0.18, 1.273, -1.273, -55, 0.68],
        [0.3, 1.414, -1.414, -25, 0.7],
        [0.48, -0.636, 0.636, 8],
        [0.6, -0.354, 0.354, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.44],
        [0.54, -0.919, 0.919],
        [0.68, 0.212, -0.212],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 3],
      origin: [9, 15],
      run: [
        [0, 0, 0, 90],
        [0.44, 0, 0, 90],
        [0.57, -1.131, 1.131, 40],
        [0.7, -0.566, 0.566, 8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { SquareSparkles as SquareSparklesIcon };
