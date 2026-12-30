"use client";
// Generated from icons/motion/tic-tac-toe.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TicTacToe as TicTacToeStatic } from "@/registry/default/components/icons/tic-tac-toe";

export const TicTacToe = /* @__PURE__ */ createAnimatedIcon(TicTacToeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4, 5],
      origin: [5.5, 5.5],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.75],
        [0.22, 0, 0, 0, 1.1],
        [0.36],
        [0.58, 0, 0, 0, 1.1],
        [0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [6],
      origin: [18.5, 5.5],
      run: [
        [0],
        [0.14],
        [0.24, 0, 0, 0, 0.72],
        [0.36, 0, 0, 0, 1.12],
        [0.5],
        [0.62, 0, 0, 0, 1.1],
        [0.76],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [18.5, 18.5],
      run: [
        [0],
        [0.28],
        [0.38, 0, 0, 0, 0.75],
        [0.5, 0, 0, 0, 1.1],
        [0.64, 0, 0, 0, 1.1],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [7],
      origin: [5.5, 18.5],
      run: [
        [0],
        [0.4],
        [0.5, 0, 0, 0, 0.72],
        [0.63, 0, 0, 0, 1.12],
        [0.8, 0, 0, 0, 0.9],
        [0.9, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.63],
        [0.78, 0, 0, 7],
        [0.9, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { TicTacToe as TicTacToeIcon };
