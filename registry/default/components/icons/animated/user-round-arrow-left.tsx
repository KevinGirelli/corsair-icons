"use client";
// Generated from icons/motion/user-round-arrow-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundArrowLeft as UserRoundArrowLeftStatic } from "@/registry/default/components/icons/user-round-arrow-left";

export const UserRoundArrowLeft = /* @__PURE__ */ createAnimatedIcon(UserRoundArrowLeftStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [10, 21],
      run: [
        [0],
        [0.12, 1],
        [0.2, 1],
        [0.3, 1, 0.4, -8],
        [0.42, 1, 0.4, -8],
        [0.58, -1.9, 0, 5],
        [0.68, -1.8, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [10, 21],
      run: [
        [0],
        [0.12, 1],
        [0.2, 1],
        [0.3, 1, 0, 0, 1, 0.95],
        [0.42, 1, 0, 0, 1, 0.95],
        [0.58, -1.9],
        [0.68, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2],
      run: [
        [0],
        [0.12, 0.6],
        [0.3, 0.6],
        [0.46, 1.8],
        [0.58, -1.6],
        [0.68, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { UserRoundArrowLeft as UserRoundArrowLeftIcon };
