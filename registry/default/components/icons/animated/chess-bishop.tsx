"use client";
// Generated from icons/motion/chess-bishop.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChessBishop as ChessBishopStatic } from "@/registry/default/components/icons/chess-bishop";

export const ChessBishop = /* @__PURE__ */ createAnimatedIcon(ChessBishopStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [12, 22],
      run: [
        [0],
        [0.13, -0.8, -0.4, -6],
        [0.27, 0, 0, 1],
        [0.42, 0.8, -0.4, 7],
        [0.56, 0, 0, -1],
        [0.75, 0, -1.4, -3],
        [0.89, 0, 0.3, 0, 1.02, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ChessBishop as ChessBishopIcon };
