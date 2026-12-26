"use client";
// Generated from icons/motion/circuit-board.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircuitBoard as CircuitBoardStatic } from "@/registry/default/components/icons/circuit-board";

export const CircuitBoard = /* @__PURE__ */ createAnimatedIcon(CircuitBoardStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.1, -0.8],
        [0.24, 1.2],
        [0.4, -0.8],
        [0.56, 1.2],
        [0.72, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [17, 9],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.133, 1],
        [0.24, 0, 0, 0, 0.8, 1],
        [0.4, 0, 0, 0, 1.133, 1],
        [0.56, 0, 0, 0, 0.8, 1],
        [0.72, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.08],
        [0.18, 0.8],
        [0.34, -1.2],
        [0.5, 0.8],
        [0.66, -1.2],
        [1],
      ],
      easing: ["linear", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [7, 15],
      run: [
        [0],
        [0.08],
        [0.18, 0, 0, 0, 1.133, 1],
        [0.34, 0, 0, 0, 0.8, 1],
        [0.5, 0, 0, 0, 1.133, 1],
        [0.66, 0, 0, 0, 0.8, 1],
        [1],
      ],
      easing: ["linear", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12],
        [0.26, 1, 0, 4],
        [0.42, -1, 0, -4],
        [0.58, 1, 0, 4],
        [0.72, 0, 0, -3],
        [1],
      ],
      easing: ["linear", "", "", "", "", 0.5],
    },
  ],
});
export { CircuitBoard as CircuitBoardIcon };
