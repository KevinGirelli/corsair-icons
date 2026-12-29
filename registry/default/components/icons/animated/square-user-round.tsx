"use client";
// Generated from icons/motion/square-user-round.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareUserRound as SquareUserRoundStatic } from "@/registry/default/components/icons/square-user-round";

export const SquareUserRound = /* @__PURE__ */ createAnimatedIcon(SquareUserRoundStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0.84],
        [0.26, 0, 0.42],
        [0.4, 0, 1.08],
        [0.53, 0, -1.45],
        [0.7, 0, 0.3, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.86],
        [0.26, 0, 0, 0, 1, 0.93],
        [0.4, 0, 0, 0, 1, 0.82],
        [0.53, 0, 0, 0, 1, 1.2],
        [0.7, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.95],
        [0.26, 0, 0, 0, 1, 0.97],
        [0.4, 0, 0, 0, 1, 0.92],
        [0.53, 0, 0, 0, 1, 1.08],
        [0.7, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { SquareUserRound as SquareUserRoundIcon };
