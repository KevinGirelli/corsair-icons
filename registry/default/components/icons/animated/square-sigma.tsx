"use client";
// Generated from icons/motion/square-sigma.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareSigma as SquareSigmaStatic } from "@/registry/default/components/icons/square-sigma";

export const SquareSigma = /* @__PURE__ */ createAnimatedIcon(SquareSigmaStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.68],
        [0.26, -1.6, 0, 0, 0.7],
        [0.38, 0, 0, 0, 0.85],
        [0.48, -1.6, 0, 0, 0.87],
        [0.6],
        [0.74, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.26],
        [0.38, 0, 0, 0, 1.03],
        [0.48, 0, 0, 0, 1.03],
        [0.6, 0, 0, 0, 1.06],
        [0.74, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["linear", "", "", "", "", 0.7],
    },
  ],
});
export { SquareSigma as SquareSigmaIcon };
