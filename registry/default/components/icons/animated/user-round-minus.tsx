"use client";
// Generated from icons/motion/user-round-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundMinus as UserRoundMinusStatic } from "@/registry/default/components/icons/user-round-minus";

export const UserRoundMinus = /* @__PURE__ */ createAnimatedIcon(UserRoundMinusStatic, {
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
        [0.11, -0.6, 0, -5],
        [0.27, 0.9, -1.3, 4],
        [0.4, 0.9, 0, 3, 1.05, 0.88],
        [0.5, 0.8, 0, 0, 0.98, 0.97],
        [0.6, 0.8, 0, -2, 1.04, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.22],
        [0.33, 2.2],
        [0.62, 2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { UserRoundMinus as UserRoundMinusIcon };
