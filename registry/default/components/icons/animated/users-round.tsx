"use client";
// Generated from icons/motion/users-round.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UsersRound as UsersRoundStatic } from "@/registry/default/components/icons/users-round";

export const UsersRound = /* @__PURE__ */ createAnimatedIcon(UsersRoundStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 0],
      origin: [10, 21],
      run: [
        [0],
        [0.13, 0, -1],
        [0.27, 0, 0.3],
        [0.41, 0, -1],
        [0.55, 0, 0.3],
        [0.7, 0.4, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [20, 20],
      run: [
        [0],
        [0.13, 0.3, 0.2],
        [0.27, 0, -1],
        [0.41, 0.3, 0.2],
        [0.55, 0, -1],
        [0.7, 0.6, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { UsersRound as UsersRoundIcon };
