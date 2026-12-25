"use client";
// Generated from icons/motion/volume-1.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Volume1 as Volume1Static } from "@/registry/default/components/icons/volume-1";

export const Volume1 = /* @__PURE__ */ createAnimatedIcon(Volume1Static, {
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
        [0.12, 0, 0, 0, 0.91, 1.04],
        [0.24, 0, 0, 0, 1.06, 0.97],
        [0.38, 0, 0, 0, 0.94, 1.03],
        [0.5, 0, 0, 0, 1.04, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, -1.2, 0, 0, 0.85],
        [0.3, 2.8, 0, 0, 1.12],
        [0.42, -0.4, 0, 0, 0.92],
        [0.58, 1.8, 0, 0, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Volume1 as Volume1Icon };
