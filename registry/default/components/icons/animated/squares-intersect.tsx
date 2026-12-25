"use client";
// Generated from icons/motion/squares-intersect.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquaresIntersect as SquaresIntersectStatic } from "@/registry/default/components/icons/squares-intersect";

export const SquaresIntersect = /* @__PURE__ */ createAnimatedIcon(SquaresIntersectStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 3, 4, 8, 10],
      run: [
        [0],
        [0.22, -1.8, -1.8, 0, 1, 1, 0],
        [0.52, -1.8, -1.8, 0, 1, 1, 0],
        [0.72, 0.4, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0, 2, 5, 6, 7],
      run: [
        [0],
        [0.22, 1.8, 1.8, 0, 1, 1, 0],
        [0.52, 1.8, 1.8, 0, 1, 1, 0],
        [0.72, -0.4, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [9],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.88],
        [0.36, 0, 0, 0, 1.25],
        [0.54, 0, 0, 0, 1.25],
        [0.72, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { SquaresIntersect as SquaresIntersectIcon };
