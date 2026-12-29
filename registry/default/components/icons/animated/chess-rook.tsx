"use client";
// Generated from icons/motion/chess-rook.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChessRook as ChessRookStatic } from "@/registry/default/components/icons/chess-rook";

export const ChessRook = /* @__PURE__ */ createAnimatedIcon(ChessRookStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 1.7],
        [0.25, 1.1, 0, 2],
        [0.43, -1.7],
        [0.55, -1.1, 0, -2],
        [0.73, 1.4, 0, 7],
        [0.88, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ChessRook as ChessRookIcon };
