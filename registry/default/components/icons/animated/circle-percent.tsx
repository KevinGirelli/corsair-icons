"use client";
// Generated from icons/motion/circle-percent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CirclePercent as CirclePercentStatic } from "@/registry/default/components/icons/circle-percent";

export const CirclePercent = /* @__PURE__ */ createAnimatedIcon(CirclePercentStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 9],
        [0.26, 0, 0, 14],
        [0.39, 0, 0, 17, 0.96],
        [0.54, 0, 0, 18, 0.92],
        [0.72, 0, 0, -13, 0.86],
        [0.88, 0, 0, 3, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.98],
        [0.26, 0, 0, 0, 0.96],
        [0.39, 0, 0, 0, 0.94],
        [0.54, 0, 0, 0, 0.91],
        [0.72, 0, 0, 0, 1.04],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { CirclePercent as CirclePercentIcon };
