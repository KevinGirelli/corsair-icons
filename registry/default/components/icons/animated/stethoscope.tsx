"use client";
// Generated from icons/motion/stethoscope.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Stethoscope as StethoscopeStatic } from "@/registry/default/components/icons/stethoscope";

export const Stethoscope = /* @__PURE__ */ createAnimatedIcon(StethoscopeStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [20, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.12],
        [0.22, 0, 0, 0, 0.9],
        [0.35, 0, 0, 0, 1.15],
        [0.48, 0, 0, 0, 0.9],
        [0.66, 0, 0, 0, 1.2],
        [0.83, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [8, 15],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.98, 1.04],
        [0.26, 0, 0, 0, 1.02, 0.95],
        [0.39, 0, 0, 0, 0.97, 1.06],
        [0.52, 0, 0, 0, 1.03, 0.92],
        [0.7, 0, 0, 0, 0.97, 1.09],
        [0.86, 0, 0, 0, 1.01, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, -0.4],
        [0.22, 0, 0.3],
        [0.35, 0, -0.6],
        [0.48, 0, 0.4],
        [0.66, 0, -1.3, -2],
        [0.83, 0, 0.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Stethoscope as StethoscopeIcon };
