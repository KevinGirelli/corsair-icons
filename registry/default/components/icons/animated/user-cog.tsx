"use client";
// Generated from icons/motion/user-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserCog as UserCogStatic } from "@/registry/default/components/icons/user-cog";

export const UserCog = /* @__PURE__ */ createAnimatedIcon(UserCogStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [10],
      origin: [9, 15],
      run: [
        [0],
        [0.08, 0, 0, 7],
        [0.18, 0, 0, -10],
        [0.28, 0, 0, 7],
        [0.4, 0, 0, -6],
        [0.5, 0, 0, 4],
        [0.64, 0, 0.8, 0, 1.03, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      origin: [18, 15],
      run: [
        [0, 0, 0, -90],
        [0.24, 0, 0, -90],
        [0.36, 0, 0, -42],
        [0.46, 0, 0, -45],
        [0.6, 0, 0, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [6, 21],
      run: [
        [0],
        [0.5],
        [0.64, 0, 0, 0, 1, 0.86],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { UserCog as UserCogIcon };
