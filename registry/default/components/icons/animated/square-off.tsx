"use client";
// Generated from icons/motion/square-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareOff as SquareOffStatic } from "@/registry/default/components/icons/square-off";

export const SquareOff = /* @__PURE__ */ createAnimatedIcon(SquareOffStatic, {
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
        [0.14, 0, 0, 2, 0.94],
        [0.28, 0, 0, -2],
        [0.42, 0, 0, -2.5, 0.91],
        [0.56, 0, 0, 2],
        [0.76, 0, 0, 0, 1.03],
        [0.91, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [6, 18],
      run: [
        [0],
        [0.14],
        [0.42, -0.75, 0.75],
        [0.56],
        [0.76, -0.5, 0.5],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [18, 6],
      run: [
        [0],
        [0.14],
        [0.42, 0.75, -0.75],
        [0.56],
        [0.76, 0.5, -0.5],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, -1.2],
        [0.28, 0, 0.3],
        [0.42, 0, -1.5, -3],
        [0.56, 0, 0.4],
        [0.76, 0, 0, 7],
        [0.91, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareOff as SquareOffIcon };
