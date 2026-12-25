"use client";
// Generated from icons/motion/arrow-up-from-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUpFromDot as ArrowUpFromDotStatic } from "@/registry/default/components/icons/arrow-up-from-dot";

export const ArrowUpFromDot = /* @__PURE__ */ createAnimatedIcon(ArrowUpFromDotStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 16],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.96],
        [0.24, 0, 0, 0, 1, 0.9],
        [0.4, 0, 0, 0, 1, 0.82],
        [0.54, 0, -1.9, 0, 1, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.25],
        [0.2, 0, 0, 0, 0.75],
        [0.3, 0, 0, 0, 1.4],
        [0.4, 0, 0, 0, 0.7],
        [0.48, 0, 1.4, 0, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { ArrowUpFromDot as ArrowUpFromDotIcon };
