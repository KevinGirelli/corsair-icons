"use client";
// Generated from icons/motion/square-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquarePen as SquarePenStatic } from "@/registry/default/components/icons/square-pen";

export const SquarePen = /* @__PURE__ */ createAnimatedIcon(SquarePenStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [8, 16],
      run: [
        [0],
        [0.16, -1.556, 1.556],
        [0.34, 0.99, -0.99],
        [0.44, 0.707, -0.707, 6],
        [0.52, 0.849, -0.849, -1],
        [0.6, 0.707, -0.707, 6],
        [0.74, -0.424, 0.424],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.18, 0, 1.1],
        [0.36],
        [0.45, 0, 0, 2],
        [0.53],
        [0.61, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { SquarePen as SquarePenIcon };
