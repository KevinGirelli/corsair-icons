"use client";
// Generated from icons/motion/user-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserCheck as UserCheckStatic } from "@/registry/default/components/icons/user-check";

export const UserCheck = /* @__PURE__ */ createAnimatedIcon(UserCheckStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [9, 11],
      run: [
        [0],
        [0.12, 0, -1.4],
        [0.22, 0, -1.4],
        [0.31, 0, -0.2],
        [0.4, 0, -1.4],
        [0.52, 0, -1.4],
        [0.66, 0, 1.1, 0, 1.04, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [9, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.09],
        [0.52, 0, 0, 0, 1, 1.09],
        [0.66, 0, 0, 0, 1, 0.83],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [18, 13],
      run: [
        [0],
        [0.24],
        [0.4, 0.6, -1.8, -8],
        [0.5, 0, 0.6, 0, 1.12, 0.86],
        [0.64, 0, 0.6, 0, 1.12, 0.86],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { UserCheck as UserCheckIcon };
