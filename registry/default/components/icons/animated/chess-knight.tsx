"use client";
// Generated from icons/motion/chess-knight.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChessKnight as ChessKnightStatic } from "@/registry/default/components/icons/chess-knight";

export const ChessKnight = /* @__PURE__ */ createAnimatedIcon(ChessKnightStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, -1.2],
        [0.26, 1, -1.2],
        [0.38, 0, 0.2],
        [0.5, 0, -1.4],
        [0.62, -1.1, -1.4],
        [0.76],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [19, 22],
      run: [
        [0],
        [0.5],
        [0.62, 0, 0, 1],
        [0.76, 0, 0, 7],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { ChessKnight as ChessKnightIcon };
