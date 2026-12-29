"use client";
// Generated from icons/motion/chess-pawn.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChessPawn as ChessPawnStatic } from "@/registry/default/components/icons/chess-pawn";

export const ChessPawn = /* @__PURE__ */ createAnimatedIcon(ChessPawnStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.06, 0.92],
        [0.25, 0, 0, 0, 0.97, 1.05],
        [0.38, 0, 0, 0, 1.08, 0.9],
        [0.51, 0, 0, 0, 0.96, 1.06],
        [0.72, 0, 0, 0, 0.95, 1.1],
        [0.87, 0, 0, 0, 1.04, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.25, 0, -0.9],
        [0.38, 0, 0.4],
        [0.51, 0, -1, 2],
        [0.72, 0, -1.6, -2],
        [0.87, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { ChessPawn as ChessPawnIcon };
