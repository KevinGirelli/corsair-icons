"use client";
// Generated from icons/motion/between-vertical-start.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BetweenVerticalStart as BetweenVerticalStartStatic } from "@/registry/default/components/icons/between-vertical-start";

export const BetweenVerticalStart = /* @__PURE__ */ createAnimatedIcon(BetweenVerticalStartStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.14, 0, -1.4],
        [0.3, 0, 2.2],
        [0.44, 0, 2.2],
        [0.6, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [10, 21],
      run: [
        [0],
        [0.16],
        [0.3, -1.2, 0, -6],
        [0.5, -1.2, 0, -5.6],
        [0.66, 0, 0, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      origin: [14, 21],
      run: [
        [0],
        [0.16],
        [0.3, 1.2, 0, 6],
        [0.5, 1.2, 0, 5.6],
        [0.66, 0, 0, -0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { BetweenVerticalStart as BetweenVerticalStartIcon };
