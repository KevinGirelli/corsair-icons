"use client";
// Generated from icons/motion/user-round.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRound as UserRoundStatic } from "@/registry/default/components/icons/user-round";

export const UserRound = /* @__PURE__ */ createAnimatedIcon(UserRoundStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.16, 0, 0, 5.5],
        [0.23, 0, 0, 9.5],
        [0.42, 0, 0, -5.5],
        [0.49, 0, 0, -9.5],
        [0.66, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.16, 0, 0, -4],
        [0.23, 0, 0, -7],
        [0.42, 0, 0, 4],
        [0.49, 0, 0, 7],
        [0.66, 0, 0, 0, 1, 0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { UserRound as UserRoundIcon };
