"use client";
// Generated from icons/motion/user-round-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundCog as UserRoundCogStatic } from "@/registry/default/components/icons/user-round-cog";

export const UserRoundCog = /* @__PURE__ */ createAnimatedIcon(UserRoundCogStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [9],
      origin: [10, 21],
      run: [
        [0],
        [0.16, 0, 0, -7],
        [0.46, 0, 0, -9.5],
        [0.6, 0, -1.202, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [6],
      origin: [10, 21],
      run: [
        [0],
        [0.16],
        [0.46],
        [0.6, 0, 0, 0, 1, 1.13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1, 2, 3, 4, 5, 7, 8, 10],
      origin: [18, 18],
      run: [
        [0, 0, 0, -180],
        [0.13, 0.4, 0.3, -164],
        [0.22, 0.4, 0.3, -174],
        [0.33, 0.4, 0.3, -160],
        [0.42, 0.4, 0.3, -170],
        [0.66, 0.2, 0.2, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { UserRoundCog as UserRoundCogIcon };
