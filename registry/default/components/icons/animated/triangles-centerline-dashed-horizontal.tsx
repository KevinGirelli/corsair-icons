"use client";
// Generated from icons/motion/triangles-centerline-dashed-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrianglesCenterlineDashedHorizontal as TrianglesCenterlineDashedHorizontalStatic } from "@/registry/default/components/icons/triangles-centerline-dashed-horizontal";

export const TrianglesCenterlineDashedHorizontal = /* @__PURE__ */ createAnimatedIcon(TrianglesCenterlineDashedHorizontalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 16],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.03, 0.85],
        [0.28, 0, 0, 0, 0.98, 1.05],
        [0.42, 0, 0, 0, 0.97, 0.8],
        [0.56, 0, 0, 0, 1.02, 1.06],
        [0.75, 0, 0.8, 0, 1.02, 0.88],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [5],
      origin: [12, 8],
      run: [
        [0],
        [0.42],
        [0.56, 0, 0, 0, 0.98, 0.95],
        [0.75, 0, -0.8, 0, 1.02, 0.9],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0.6],
        [0.28, -0.6],
        [0.42, 1],
        [0.56, -1],
        [0.75, 0.3],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { TrianglesCenterlineDashedHorizontal as TrianglesCenterlineDashedHorizontalIcon };
