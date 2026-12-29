"use client";
// Generated from icons/motion/square-user.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareUser as SquareUserStatic } from "@/registry/default/components/icons/square-user";

export const SquareUser = /* @__PURE__ */ createAnimatedIcon(SquareUserStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, 1.6, -0.7],
        [0.38, 1.6, -0.7],
        [0.41, -1.6, 0.5],
        [0.54, -1.6, 0.5],
        [0.57, 1.3, -0.7],
        [0.7, 1.3, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "linear", "", "linear", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16, 0.7],
        [0.38, 0.7],
        [0.41, -1.1],
        [0.54, -1.1],
        [0.57, 0.5],
        [0.7, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "linear", "", "linear", "", 0.5],
    },
  ],
});
export { SquareUser as SquareUserIcon };
