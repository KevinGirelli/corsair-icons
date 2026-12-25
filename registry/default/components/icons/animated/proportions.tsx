"use client";
// Generated from icons/motion/proportions.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Proportions as ProportionsStatic } from "@/registry/default/components/icons/proportions";

export const Proportions = /* @__PURE__ */ createAnimatedIcon(ProportionsStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [2, 20],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.82],
        [0.34, 0, 0, 0, 0.82],
        [0.56, 0, 0, 0, 1.12],
        [0.66, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.2, -3, 0, 0, 1, 0.82],
        [0.34, -3, 0, 0, 1, 0.82],
        [0.56, 2, 0, 0, 1, 1.12],
        [0.66, 2, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
  ],
});
export { Proportions as ProportionsIcon };
