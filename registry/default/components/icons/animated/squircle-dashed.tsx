"use client";
// Generated from icons/motion/squircle-dashed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquircleDashed as SquircleDashedStatic } from "@/registry/default/components/icons/squircle-dashed";

export const SquircleDashed = /* @__PURE__ */ createAnimatedIcon(SquircleDashedStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 4, 1, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.05],
        [0.28, 0, 0, 0, 0.94],
        [0.42, 0, 0, 0, 1.05],
        [0.56, 0, 0, 0, 0.92],
        [0.76, 0, 0, 5, 1.04],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2, 3, 6, 7],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.95],
        [0.28, 0, 0, 0, 1.03],
        [0.42, 0, 0, 0, 0.92],
        [0.56, 0, 0, 0, 1.04],
        [0.76, 0, 0, 5, 1.03],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 3],
        [0.56, 0, 0, -5],
        [0.76, 0, -0.6, 8],
        [0.91, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { SquircleDashed as SquircleDashedIcon };
