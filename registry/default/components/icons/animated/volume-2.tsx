"use client";
// Generated from icons/motion/volume-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Volume2 as Volume2Static } from "@/registry/default/components/icons/volume-2";

export const Volume2 = /* @__PURE__ */ createAnimatedIcon(Volume2Static, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.9, 1.04],
        [0.32, 0, 0, 0, 1.07, 0.97],
        [0.48, 0, 0, 0, 0.97, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0],
        [0.18, 0, 0, 0, 0.5, 0.5, 0],
        [0.42, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [13, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.76, 0.76, 0],
        [0.56, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  tone: [0],
});
export { Volume2 as Volume2Icon };
