"use client";
// Generated from icons/motion/sigma.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sigma as SigmaStatic } from "@/registry/default/components/icons/sigma";

export const Sigma = /* @__PURE__ */ createAnimatedIcon(SigmaStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [6, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.05, 0.94],
        [0.24, 0, 0, 0, 0.98, 1.03],
        [0.36, 0, 0, 0, 1.07, 0.91],
        [0.48, 0, 0, 0, 1, 1.04],
        [0.66, 0, 0, -3, 0.91, 1.08],
        [0.84, 0, 0, 1, 1.03, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.24],
        [0.36, 0, 0, -3],
        [0.48, 0, 0, 2],
        [0.66, 0, 0, 7],
        [0.84, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { Sigma as SigmaIcon };
