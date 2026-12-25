"use client";
// Generated from icons/motion/between-vertical-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BetweenVerticalEnd as BetweenVerticalEndStatic } from "@/registry/default/components/icons/between-vertical-end";

export const BetweenVerticalEnd = /* @__PURE__ */ createAnimatedIcon(BetweenVerticalEndStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.18, -3.2],
        [0.6, -3.2],
        [0.78, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18, 3.2],
        [0.6, 3.2],
        [0.78, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [12, 20.5],
      run: [
        [0],
        [0.14, 0, 0.8, 0, 0.7],
        [0.36, 0, -8, 0, 0.7],
        [0.46, 0, -8, 0, 0.7],
        [0.66, 0, 0.4, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { BetweenVerticalEnd as BetweenVerticalEndIcon };
