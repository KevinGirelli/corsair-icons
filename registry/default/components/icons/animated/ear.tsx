"use client";
// Generated from icons/motion/ear.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ear as EarStatic } from "@/registry/default/components/icons/ear";

export const Ear = /* @__PURE__ */ createAnimatedIcon(EarStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.18, -1.8, 0, -7],
        [0.3, -2, 0, 0, 0.96, 1.02],
        [0.52, -2, 0, 0, 0.96, 1.02],
        [0.66, 1.8, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 9.5],
      run: [
        [0],
        [0.18, -2.1, 0, -7],
        [0.28, -2, 0, 0, 0.94],
        [0.34, -2, 0, 0, 1.09],
        [0.4, -2, 0, 0, 0.94],
        [0.52, -2, 0, 0, 1.09],
        [0.66, 2.1, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Ear as EarIcon };
