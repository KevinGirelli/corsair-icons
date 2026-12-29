"use client";
// Generated from icons/motion/user-round-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundCheck as UserRoundCheckStatic } from "@/registry/default/components/icons/user-round-check";

export const UserRoundCheck = /* @__PURE__ */ createAnimatedIcon(UserRoundCheckStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 0],
      origin: [10, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.97, 1.06],
        [0.23, 0, 0, 0, 0.98, 1.04],
        [0.35, 0, 0, 0, 0.95, 1.11],
        [0.54, 0, 0, 0, 0.95, 1.11],
        [0.68, 0, 0, 0, 1.03, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [18, 21],
      run: [
        [0],
        [0.34],
        [0.46, 0.8, -1.8, -10],
        [0.56, 0, 0, 0, 1.12, 0.88],
        [0.66, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { UserRoundCheck as UserRoundCheckIcon };
