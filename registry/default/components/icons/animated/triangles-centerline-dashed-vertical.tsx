"use client";
// Generated from icons/motion/triangles-centerline-dashed-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrianglesCenterlineDashedVertical as TrianglesCenterlineDashedVerticalStatic } from "@/registry/default/components/icons/triangles-centerline-dashed-vertical";

export const TrianglesCenterlineDashedVertical = /* @__PURE__ */ createAnimatedIcon(TrianglesCenterlineDashedVerticalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [8, 12],
      run: [
        [0],
        [0.14, 0.4, 0, 0, 0.9, 1],
        [0.28, -0.8],
        [0.42, 0.4, 0, 0, 0.86, 1],
        [0.56, -0.9],
        [0.75, 0, 0, 0, 0.92, 1.03],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [4],
      origin: [16, 12],
      run: [
        [0],
        [0.14, -0.4, 0, 0, 0.9, 1],
        [0.28, 0.8],
        [0.42, -0.4, 0, 0, 0.86, 1],
        [0.56, 0.9],
        [0.75, 0, 0, 0, 0.92, 1.03],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0.6],
        [0.28, 0, -0.6],
        [0.42, 0, 1],
        [0.56, 0, -1],
        [0.75, 0, -0.3],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { TrianglesCenterlineDashedVertical as TrianglesCenterlineDashedVerticalIcon };
