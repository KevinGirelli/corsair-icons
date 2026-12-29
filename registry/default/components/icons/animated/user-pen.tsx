"use client";
// Generated from icons/motion/user-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserPen as UserPenStatic } from "@/registry/default/components/icons/user-pen";

export const UserPen = /* @__PURE__ */ createAnimatedIcon(UserPenStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [13, 22],
      run: [
        [0],
        [0.09, 0, 0, -6],
        [0.17, 0, 0, 7],
        [0.25, 0, 0, -6],
        [0.33, 0, 0, 7],
        [0.42],
        [0.6, 0.6, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.12, -1.4, -1.2],
        [0.36, -1.4, -1.2],
        [0.5, 1.8, 0.3],
        [0.6, 1.8, 0.3],
        [0.7, -1, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [3, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.1],
        [0.36, 0, 0, 0, 1, 1.1],
        [0.5, 0, 0, 0, 1, 0.92],
        [0.6, 0, 0, 0, 1, 0.92],
        [0.7, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { UserPen as UserPenIcon };
