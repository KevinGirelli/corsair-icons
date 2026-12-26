"use client";
// Generated from icons/motion/chart-spline.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartSpline as ChartSplineStatic } from "@/registry/default/components/icons/chart-spline";

export const ChartSpline = /* @__PURE__ */ createAnimatedIcon(ChartSplineStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [7, 16],
      run: [
        [0],
        [0.28, 0, 0, 0, 1, 1.22],
        [0.42, 0, 0, 0, 1, 1.22],
        [0.54, 0, 0, 0, 1, 0.8],
        [0.68, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [13, 10.5],
      run: [
        [0],
        [0.28, 0, -1.21, 7.3, 1, 0.92],
        [0.42, 0, -1.21, 7.3, 1, 0.92],
        [0.54, 0, 1.1, -9, 1, 1.12],
        [0.68, 0, 0.165, -6.2, 1, 1.24],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M7 16c.5-2 1.5-7 4-7 1 0 1.5.75 2 1.5", opacity: "0" },
    ],
    [
      "path",
      { d: "M13 10.5c.5.75 1 1.5 2 1.5 2.5 0 4.5-5 5-7", opacity: "0" },
    ],
  ],
});
export { ChartSpline as ChartSplineIcon };
