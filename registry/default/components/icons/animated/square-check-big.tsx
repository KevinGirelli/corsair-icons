"use client";
// Generated from icons/motion/square-check-big.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareCheckBig as SquareCheckBigStatic } from "@/registry/default/components/icons/square-check-big";

export const SquareCheckBig = /* @__PURE__ */ createAnimatedIcon(SquareCheckBigStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 14],
      run: [
        [0],
        [0.24, 1, -1.7, -5],
        [0.42, 0, 1.1, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.98, 1.03],
        [0.46, 0, 0, 0, 1.04, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { SquareCheckBig as SquareCheckBigIcon };
