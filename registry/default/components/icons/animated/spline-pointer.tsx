"use client";
// Generated from icons/motion/spline-pointer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SplinePointer as SplinePointerStatic } from "@/registry/default/components/icons/spline-pointer";

export const SplinePointer = /* @__PURE__ */ createAnimatedIcon(SplinePointerStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12.5, 12.5],
      run: [
        [0],
        [0.14, 0, 0, 4, 0.97],
        [0.28, 0, 0, -2, 0.98],
        [0.42, 0, 0, 5, 0.96],
        [0.56, 0, 0, -2, 0.98],
        [0.72, 0, 0, 7, 0.92],
        [0.88, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 2],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 3],
        [0.56, 0, 0, -4],
        [0.72, 0, 0, 7],
        [0.88, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SplinePointer as SplinePointerIcon };
