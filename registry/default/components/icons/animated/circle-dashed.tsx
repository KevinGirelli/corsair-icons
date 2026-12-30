"use client";
// Generated from icons/motion/circle-dashed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleDashed as CircleDashedStatic } from "@/registry/default/components/icons/circle-dashed";

export const CircleDashed = /* @__PURE__ */ createAnimatedIcon(CircleDashedStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 16],
        [0.28, 0, 0, 8],
        [0.42, 0, 0, 30],
        [0.56, 0, 0, -10],
        [0.74, 0, 0, 52, 0.93],
        [0.9, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0.6],
        [0.28],
        [0.42, 0, -0.7],
        [0.56, 0, 0.4],
        [0.74, 0, -1.2],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { CircleDashed as CircleDashedIcon };
