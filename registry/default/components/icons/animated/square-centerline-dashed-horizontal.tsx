"use client";
// Generated from icons/motion/square-centerline-dashed-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareCenterlineDashedHorizontal as SquareCenterlineDashedHorizontalStatic } from "@/registry/default/components/icons/square-centerline-dashed-horizontal";

export const SquareCenterlineDashedHorizontal = /* @__PURE__ */ createAnimatedIcon(SquareCenterlineDashedHorizontalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [3, 12],
      run: [
        [0],
        [0.14, 0.4, 0, 0, 0.96, 1],
        [0.28, -1.2],
        [0.42, 0.4, 0, 0, 0.94, 1],
        [0.56, -1.6],
        [0.75, 0, 0, 0, 1, 1.03],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [21, 12],
      run: [
        [0],
        [0.14, -0.4, 0, 0, 0.96, 1],
        [0.28, 1.2],
        [0.42, -0.4, 0, 0, 0.94, 1],
        [0.56, 1.6],
        [0.75, 0, 0, 0, 1, 1.03],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14],
        [0.42, 0, 0.4],
        [0.56, 0, -0.4],
        [0.75, 0, -0.8, -6],
        [0.9, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { SquareCenterlineDashedHorizontal as SquareCenterlineDashedHorizontalIcon };
