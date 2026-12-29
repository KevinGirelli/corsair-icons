"use client";
// Generated from icons/motion/user-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserPlus as UserPlusStatic } from "@/registry/default/components/icons/user-plus";

export const UserPlus = /* @__PURE__ */ createAnimatedIcon(UserPlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      run: [
        [0],
        [0.1, 1.6],
        [0.2, -0.7],
        [0.31, -0.6, 1.4],
        [0.42, -0.5, -1.4],
        [0.53, -0.6, 1.4],
        [0.64, -0.5, -1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.2],
        [0.31, 0, 1],
        [0.42, 0, -1.1],
        [0.53, 0, 1],
        [0.64, 0, -1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [9, 21],
      run: [
        [0],
        [0.2],
        [0.31, 0, 0, 0, 1, 0.88],
        [0.42, 0, 0, 0, 1, 1.12],
        [0.53, 0, 0, 0, 1, 0.88],
        [0.64, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
  ],
});
export { UserPlus as UserPlusIcon };
