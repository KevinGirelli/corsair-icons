"use client";
// Generated from icons/motion/user-key.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserKey as UserKeyStatic } from "@/registry/default/components/icons/user-key";

export const UserKey = /* @__PURE__ */ createAnimatedIcon(UserKeyStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [10, 11],
      run: [
        [0],
        [0.09, -1.3, 1],
        [0.18, 0, -0.4],
        [0.27, 1.2, 1],
        [0.38, 0, -0.4],
        [0.54, 1.7, 0.6],
        [0.68, 1.7, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [9, 21],
      run: [
        [0],
        [0.09, 0, 0, 0, 1, 0.84],
        [0.18, 0, 0, 0, 1, 1.04],
        [0.27, 0, 0, 0, 1, 0.84],
        [0.38, 0, 0, 0, 1, 1.04],
        [0.54, 0, 0, 0, 1, 0.93],
        [0.68, 0, 0, 0, 1, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 4],
      origin: [20, 19],
      run: [
        [0],
        [0.3],
        [0.37, 0, 0, -10],
        [0.45, 0, 0, 10],
        [0.53, 0, 0, -9],
        [0.61, 0, 0, 7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { UserKey as UserKeyIcon };
