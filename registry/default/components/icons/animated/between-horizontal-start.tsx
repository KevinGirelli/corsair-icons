"use client";
// Generated from icons/motion/between-horizontal-start.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BetweenHorizontalStart as BetweenHorizontalStartStatic } from "@/registry/default/components/icons/between-horizontal-start";

export const BetweenHorizontalStart = /* @__PURE__ */ createAnimatedIcon(BetweenHorizontalStartStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.08, -1.6],
        [0.16, 0.2],
        [0.24, -1.6],
        [0.32, 0.2],
        [0.5, 2.7],
        [0.62, 2.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.32],
        [0.46, 0, -2.6],
        [0.66, 0, -2.6],
        [0.82, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.32],
        [0.46, 0, 2.6],
        [0.66, 0, 2.6],
        [0.82, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { BetweenHorizontalStart as BetweenHorizontalStartIcon };
