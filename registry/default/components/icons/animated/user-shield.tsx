"use client";
// Generated from icons/motion/user-shield.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserShield as UserShieldStatic } from "@/registry/default/components/icons/user-shield";

export const UserShield = /* @__PURE__ */ createAnimatedIcon(UserShieldStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [18, 22],
      run: [
        [0],
        [0.14, 1, -1.7],
        [0.27, 1, -1.7],
        [0.33, 0.6, -1.1, -7],
        [0.46, 0.7, -1.6],
        [0.64, 0.5, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [9, 11],
      run: [
        [0],
        [0.14, -1, 1, 0, 1.03, 0.94],
        [0.44, -1, 1, 0, 1.03, 0.94],
        [0.6, 1.2, -1.5],
        [0.68, 1.2, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [6, 21],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.82],
        [0.44, 0, 0, 0, 1, 0.82],
        [0.6, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { UserShield as UserShieldIcon };
