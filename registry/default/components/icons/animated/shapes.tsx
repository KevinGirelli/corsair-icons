"use client";
// Generated from icons/motion/shapes.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shapes as ShapesStatic } from "@/registry/default/components/icons/shapes";

export const Shapes = /* @__PURE__ */ createAnimatedIcon(ShapesStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 6.5],
      run: [
        [0],
        [0.14, 0, -1, 6],
        [0.28],
        [0.56],
        [0.74, 0, -0.8, -10],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [6.5, 17.5],
      run: [
        [0],
        [0.14],
        [0.28, 0, 0, -8, 0.95],
        [0.42, 0, 0, 4],
        [0.56],
        [0.74, 0, 0, 8, 0.92],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [17.5, 17.5],
      run: [
        [0],
        [0.28],
        [0.42, 1, 0.3],
        [0.56, 0, 0, 0, 0.88],
        [0.74, 0.7, 0, 0, 1.03],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { Shapes as ShapesIcon };
