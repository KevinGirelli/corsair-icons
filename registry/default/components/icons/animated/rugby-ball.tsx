"use client";
// Generated from icons/motion/rugby-ball.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RugbyBall as RugbyBallStatic } from "@/registry/default/components/icons/rugby-ball";

export const RugbyBall = /* @__PURE__ */ createAnimatedIcon(RugbyBallStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 25, 0.93],
        [0.25, 0, 0, -20, 0.95],
        [0.37, 0, 0, 8, 0.97],
        [0.48, 0, 0, -6, 1.02],
        [0.7, 0, 0, 50, 0.86],
        [0.86, 0, 0, -7, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 1, -1.2],
        [0.25, -1.2, 0.6],
        [0.37, 0, -0.4],
        [0.48, 0, 0.8],
        [0.7, 0.6, -1.6],
        [0.86, -0.3, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { RugbyBall as RugbyBallIcon };
