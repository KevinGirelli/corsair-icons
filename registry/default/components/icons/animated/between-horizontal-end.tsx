"use client";
// Generated from icons/motion/between-horizontal-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BetweenHorizontalEnd as BetweenHorizontalEndStatic } from "@/registry/default/components/icons/between-horizontal-end";

export const BetweenHorizontalEnd = /* @__PURE__ */ createAnimatedIcon(BetweenHorizontalEndStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.14, 1.6],
        [0.34, -2.7],
        [0.5, -2.7],
        [0.7, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.16],
        [0.34, 0, -2.6],
        [0.54, 0, -2.6],
        [0.72, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16],
        [0.34, 0, 2.6],
        [0.54, 0, 2.6],
        [0.72, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { BetweenHorizontalEnd as BetweenHorizontalEndIcon };
