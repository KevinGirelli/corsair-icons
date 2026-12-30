"use client";
// Generated from icons/motion/chess-queen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChessQueen as ChessQueenStatic } from "@/registry/default/components/icons/chess-queen";

export const ChessQueen = /* @__PURE__ */ createAnimatedIcon(ChessQueenStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7],
      origin: [12, 22],
      run: [
        [0],
        [0.15, 1.4, 0, 2.5],
        [0.32, -1.4, 0, -2.5],
        [0.49, 1.5, 0, 3],
        [0.64],
        [0.79, 0, 0, 0, 1.05, 0.88],
        [0.91, 0, 0, 0, 0.98, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ChessQueen as ChessQueenIcon };
