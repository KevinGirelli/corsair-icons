"use client";
// Generated from icons/motion/scissors.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Scissors as ScissorsStatic } from "@/registry/default/components/icons/scissors";

export const Scissors = /* @__PURE__ */ createAnimatedIcon(ScissorsStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      run: [
        [0],
        [0.14, -0.6],
        [0.32, 0.8],
        [0.46, 0.8],
        [0.64, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -8],
        [0.3, 0, 0, 13],
        [0.46, 0, 0, -7],
        [0.62, 0, 0, 13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 1, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 8],
        [0.3, 0, 0, -13],
        [0.46, 0, 0, 7],
        [0.62, 0, 0, -13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Scissors as ScissorsIcon };
