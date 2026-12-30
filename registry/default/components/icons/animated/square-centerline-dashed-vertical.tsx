"use client";
// Generated from icons/motion/square-centerline-dashed-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareCenterlineDashedVertical as SquareCenterlineDashedVerticalStatic } from "@/registry/default/components/icons/square-centerline-dashed-vertical";

export const SquareCenterlineDashedVertical = /* @__PURE__ */ createAnimatedIcon(SquareCenterlineDashedVerticalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.14, 0, -1.3],
        [0.28],
        [0.42, 0, -1.6],
        [0.56],
        [0.75, 0, -0.6, 0, 0.92, 1],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.14],
        [0.28, 0, 1.3],
        [0.42],
        [0.56, 0, 1.6],
        [0.75, 0, 0.6, 0, 0.92, 1],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2, 3, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0.7],
        [0.28, -0.7],
        [0.42, 1],
        [0.56, -1],
        [0.75],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareCenterlineDashedVertical as SquareCenterlineDashedVerticalIcon };
