"use client";
// Generated from icons/motion/circle-user-round.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleUserRound as CircleUserRoundStatic } from "@/registry/default/components/icons/circle-user-round";

export const CircleUserRound = /* @__PURE__ */ createAnimatedIcon(CircleUserRoundStatic, {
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
        [0.09, 0, 0, 7],
        [0.19, 0, 0, -7],
        [0.29, 0, 0, 7],
        [0.39, 0, 0, -7],
        [0.5],
        [0.64, 0, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20.056],
      run: [
        [0],
        [0.09],
        [0.19],
        [0.29],
        [0.39],
        [0.5],
        [0.64, 0, 0, 0, 1, 0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { CircleUserRound as CircleUserRoundIcon };
