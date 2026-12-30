"use client";
// Generated from icons/motion/square.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Square as SquareStatic } from "@/registry/default/components/icons/square";

export const Square = /* @__PURE__ */ createAnimatedIcon(SquareStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 5, 0.92],
        [0.28, 0, 0, -8],
        [0.42, 0, 0, 8, 0.88],
        [0.56, 0, 0, -14],
        [0.74, 0, 0, 20, 0.92],
        [0.89, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.28, 1.6],
        [0.42, -0.4],
        [0.56, -1.8],
        [0.74, 1.2, -0.6],
        [0.89, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Square as SquareIcon };
