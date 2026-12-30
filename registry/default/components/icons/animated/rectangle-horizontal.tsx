"use client";
// Generated from icons/motion/rectangle-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RectangleHorizontal as RectangleHorizontalStatic } from "@/registry/default/components/icons/rectangle-horizontal";

export const RectangleHorizontal = /* @__PURE__ */ createAnimatedIcon(RectangleHorizontalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 18],
      run: [
        [0],
        [0.13, 0, 0, -4],
        [0.26, 0, 0, 1.5],
        [0.39, 0, 0, -7],
        [0.52, 0, 0, -5],
        [0.7, 0, 0, 2, 1.02, 0.93],
        [0.87, 0, 0, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, -0.6],
        [0.26, 0, 0.3],
        [0.39, 0, -1],
        [0.52, 0, -1.6],
        [0.7, 0, 0.5],
        [0.87, 0, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { RectangleHorizontal as RectangleHorizontalIcon };
