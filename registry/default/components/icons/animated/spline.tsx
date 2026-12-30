"use client";
// Generated from icons/motion/spline.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Spline as SplineStatic } from "@/registry/default/components/icons/spline";

export const Spline = /* @__PURE__ */ createAnimatedIcon(SplineStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 9, 1.04, 0.96],
        [0.26, 0, 0, -9, 0.96, 1.04],
        [0.39, 0, 0, 12, 1.05, 0.94],
        [0.52, 0, 0, -12, 0.94, 1.05],
        [0.7, 0, 0, 0, 0.86],
        [0.87, 0, 0, 2, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, -0.8],
        [0.26, 0, 0.6],
        [0.39, 0, -1],
        [0.52, 0, 0.7],
        [0.7, 0, 1.1],
        [0.87, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Spline as SplineIcon };
