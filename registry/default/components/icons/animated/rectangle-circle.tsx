"use client";
// Generated from icons/motion/rectangle-circle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RectangleCircle as RectangleCircleStatic } from "@/registry/default/components/icons/rectangle-circle";

export const RectangleCircle = /* @__PURE__ */ createAnimatedIcon(RectangleCircleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [14, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.86, 1],
        [0.28, 0, 0, 0, 1.06, 1],
        [0.42, 0, 0, 0, 0.83, 0.98],
        [0.56, 0, 0, 0, 1.06, 1],
        [0.74, 0, 0, 0, 0.79, 0.94],
        [0.9, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0.8, 0, -3],
        [0.28, -0.8, 0, 2],
        [0.42, 1, 0, -5],
        [0.56, -1, 0, 3],
        [0.74, 0, -0.8, 7],
        [0.9, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { RectangleCircle as RectangleCircleIcon };
