"use client";
// Generated from icons/motion/user-round-key.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundKey as UserRoundKeyStatic } from "@/registry/default/components/icons/user-round-key";

export const UserRoundKey = /* @__PURE__ */ createAnimatedIcon(UserRoundKeyStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 4],
      origin: [19, 11],
      run: [
        [0],
        [0.13, 0, 0, -10],
        [0.31, 0, 0, 6],
        [0.49, 0, 0, -10],
        [0.66, 0.2, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [10, 21],
      run: [
        [0],
        [0.05],
        [0.2, 0, 0, 5],
        [0.38, 0, 0, -7.5],
        [0.55, 0, 0.48, 4],
        [0.68, 0, 1.04, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [10, 21],
      run: [
        [0],
        [0.05],
        [0.2],
        [0.38],
        [0.55, 0, 0, 0, 1, 0.94],
        [0.68, 0, 0, 0, 1, 0.87],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { UserRoundKey as UserRoundKeyIcon };
