"use client";
// Generated from icons/motion/user-round-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundX as UserRoundXStatic } from "@/registry/default/components/icons/user-round-x";

export const UserRoundX = /* @__PURE__ */ createAnimatedIcon(UserRoundXStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [10, 21],
      run: [
        [0],
        [0.12, 0, -1.11, -8],
        [0.2, 0, -1.11, -4],
        [0.28, 0, -1.11, -8],
        [0.36, 0, -1.11, -4],
        [0.46, 0, -0.37, -6],
        [0.62, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [10, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.12],
        [0.2, 0, 0, 0, 1, 1.12],
        [0.28, 0, 0, 0, 1, 1.12],
        [0.36, 0, 0, 0, 1, 1.12],
        [0.46, 0, 0, 0, 1, 1.04],
        [0.62, 0, 0, 0, 1, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2],
      origin: [19, 19],
      run: [
        [0],
        [0.3],
        [0.37, 0, 1.1, 0, 1.1],
        [0.46],
        [0.53, 0, 1.3, 0, 1.12],
        [0.66, 0, 1.1, 0, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { UserRoundX as UserRoundXIcon };
