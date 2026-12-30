"use client";
// Generated from icons/motion/weight.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Weight as WeightStatic } from "@/registry/default/components/icons/weight";

export const Weight = /* @__PURE__ */ createAnimatedIcon(WeightStatic, {
  duration: 675,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2025,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 8],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.96, 1.1],
        [0.22],
        [0.34, 0, 0, 0, 0.95, 1.15],
        [0.45],
        [0.57, 0, 0, 0, 1.06, 0.93],
        [0.71, 0, 0, 0, 0.95, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.22],
        [0.34, 0, 0, -1],
        [0.45],
        [0.57, 0, 0, 0, 1.02, 0.97],
        [0.71, 0, -1.2, 2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Weight as WeightIcon };
