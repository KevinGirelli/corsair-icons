"use client";
// Generated from icons/motion/user-round-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundPlus as UserRoundPlusStatic } from "@/registry/default/components/icons/user-round-plus";

export const UserRoundPlus = /* @__PURE__ */ createAnimatedIcon(UserRoundPlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [19, 19],
      run: [
        [0],
        [0.12, 1.5, -1.5],
        [0.22, 0.5, 0, 0, 0.82],
        [0.54, 0.5, 0, 0, 0.82],
        [0.68, 0.8, 0, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 0],
      origin: [10, 21],
      run: [
        [0],
        [0.2],
        [0.27, 0, 0, 0, 1.08],
        [0.35, 0, 0, 0, 1.01],
        [0.43, 0, 0, 0, 1.1],
        [0.51, 0, 0, 0, 1.03],
        [0.61, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { UserRoundPlus as UserRoundPlusIcon };
