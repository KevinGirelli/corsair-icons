"use client";
// Generated from icons/motion/trophy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Trophy as TrophyStatic } from "@/registry/default/components/icons/trophy";

export const Trophy = /* @__PURE__ */ createAnimatedIcon(TrophyStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [17, 7],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.15, 1],
        [0.27, 0, 0, 0, 0.92, 1],
        [0.47, 0, 0, 0, 1.15, 1],
        [0.62],
        [0.75, 0, 0, 0, 1.12, 1],
        [0.89, 0, 0, 0, 0.96, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      origin: [7, 7],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.92, 1],
        [0.27, 0, 0, 0, 1.15, 1],
        [0.47, 0, 0, 0, 0.92, 1],
        [0.57, 0, 0, 0, 1.15, 1],
        [0.75, 0, 0, 0, 1.12, 1],
        [0.89, 0, 0, 0, 0.96, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 4],
        [0.27, 0, 0, -4],
        [0.47, 0, -0.7, 4],
        [0.57, 0, 0, -3],
        [0.74, 0, -1.6],
        [0.89, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Trophy as TrophyIcon };
