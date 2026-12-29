"use client";
// Generated from icons/motion/user-star.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserStar as UserStarStatic } from "@/registry/default/components/icons/user-star";

export const UserStar = /* @__PURE__ */ createAnimatedIcon(UserStarStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [17, 17],
      run: [
        [0],
        [0.08, 0, 0, -8],
        [0.16, 0, 0, 8],
        [0.24, 0, 0, -8],
        [0.32, 0, 0, 8],
        [0.4, 0, 0, 0, 0.88],
        [0.54, 0.7, -1.4, -10, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [10, 11],
      run: [
        [0],
        [0.16, -1, 0.7, 0, 1.04, 0.94],
        [0.42, -1.1, 1, 0, 1.04, 0.92],
        [0.56, 0, -1.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [3, 21],
      run: [
        [0],
        [0.16, 0, 0, 0, 1, 0.92],
        [0.42, 0, 0, 0, 1, 0.86],
        [0.56, 0, 0, 0, 1, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { UserStar as UserStarIcon };
