"use client";
// Generated from icons/motion/chess-king.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChessKing as ChessKingStatic } from "@/registry/default/components/icons/chess-king";

export const ChessKing = /* @__PURE__ */ createAnimatedIcon(ChessKingStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [20, 22],
      run: [
        [0],
        [0.14, -1],
        [0.28, 0.2],
        [0.42, 1.1],
        [0.55],
        [0.74, 0, 0, 11],
        [0.89, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ChessKing as ChessKingIcon };
