"use client";
// Generated from icons/motion/copyright.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Copyright as CopyrightStatic } from "@/registry/default/components/icons/copyright";

export const Copyright = /* @__PURE__ */ createAnimatedIcon(CopyrightStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 10, 0.82],
        [0.26, 0, 0, -8, 1.12],
        [0.39, 0, 0, 14, 0.78],
        [0.52, 0, 0, -10, 1.15],
        [0.7, 0, 0, 0, 0.7],
        [0.86, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13],
        [0.26, 0, 0, 0, 0.96],
        [0.39],
        [0.52, 0, 0, 0, 0.94],
        [0.7, 0, 0, 0, 1.08],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.26, 0, 0, -3],
        [0.39, 0, 0, 3],
        [0.52, 0, 0, -5],
        [0.7, 0, -0.6, 6],
        [0.86, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { Copyright as CopyrightIcon };
