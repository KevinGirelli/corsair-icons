"use client";
// Generated from icons/motion/square-dashed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDashed as SquareDashedStatic } from "@/registry/default/components/icons/square-dashed";

export const SquareDashed = /* @__PURE__ */ createAnimatedIcon(SquareDashedStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [4, 6],
      origin: [12, 3],
      run: [
        [0],
        [0.15, 0, 1],
        [0.3, 0, -0.3],
        [0.46, 0, 1.2],
        [0.62, 0, -0.3],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [9, 11],
      origin: [21, 12],
      run: [
        [0],
        [0.15, 0.3],
        [0.3, -1],
        [0.46, 0.3],
        [0.62, -1.2],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [5, 7],
      origin: [12, 21],
      run: [
        [0],
        [0.15, 0, -1],
        [0.3, 0, 0.3],
        [0.46, 0, -1.2],
        [0.62, 0, 0.3],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [8, 10],
      origin: [3, 12],
      run: [
        [0],
        [0.15, -0.3],
        [0.3, 1],
        [0.46, -0.3],
        [0.62, 1.2],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -3],
        [0.3, 0, 0, 3],
        [0.46, 0, 0, -5],
        [0.62, 0, 0, 4],
        [0.78, 0, 0, 8, 1.04],
        [0.91, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareDashed as SquareDashedIcon };
