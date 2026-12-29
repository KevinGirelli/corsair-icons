"use client";
// Generated from icons/motion/square-terminal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareTerminal as SquareTerminalStatic } from "@/registry/default/components/icons/square-terminal";

export const SquareTerminal = /* @__PURE__ */ createAnimatedIcon(SquareTerminalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.13],
        [0.25],
        [0.38, 0, 0, -6],
        [0.51, 0, 0, 1],
        [0.65, 0, 0, 5],
        [0.81, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [8, 9],
      run: [
        [0],
        [0.13, 0, 0.3, 0, 1, 0.82],
        [0.25, 0, 0, 0, 1, 1.05],
        [0.38, -0.25, 0.832, -6, 1.04, 0.8],
        [0.51, 0.053, -0.069, 1, 1, 1.08],
        [0.65, 0.277, -0.337, 13, 1.1, 0.8],
        [0.81, -0.052, 0.07, -1, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [13, 13],
      run: [
        [0],
        [0.13, 0, -0.3, -14],
        [0.25, 0, 0, 4],
        [0.38, 0.696, -0.173, 14],
        [0.51, -0.018, 0.017, 1],
        [0.65, 0.572, 0.543, -11, 1.15, 1],
        [0.81, 0.017, -0.018, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { SquareTerminal as SquareTerminalIcon };
