"use client";
// Generated from icons/motion/user-lock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserLock as UserLockStatic } from "@/registry/default/components/icons/user-lock";

export const UserLock = /* @__PURE__ */ createAnimatedIcon(UserLockStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [17, 16],
      run: [
        [0],
        [0.1, 0, -0.1, 0, 1, 1.12],
        [0.18, 0, 1, 0, 1, 0.88],
        [0.28],
        [0.48, 0, 0, 0, 1, 1.06],
        [0.54, 0, -0.18, 0, 1, 1.2],
        [0.64, 0, 1, 0, 1, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [3],
      origin: [17, 16],
      run: [
        [0],
        [0.1],
        [0.18, 0, 1],
        [0.28],
        [0.56],
        [0.64, 0, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      origin: [10, 11],
      run: [
        [0],
        [0.18],
        [0.32, 0, 0, 0, 1.06],
        [0.4, 0, 0, 0, 1.04],
        [0.54, 0, -1, 0, 1.12],
        [0.67, 0, 1.1, 0, 1.03, 0.94],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [6, 21],
      run: [
        [0],
        [0.18],
        [0.32, 0, 0, 0, 1, 1.08],
        [0.4, 0, 0, 0, 1, 1.05],
        [0.54, 0, 0, 0, 1, 1.15],
        [0.67, 0, 0, 0, 1, 0.85],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { UserLock as UserLockIcon };
