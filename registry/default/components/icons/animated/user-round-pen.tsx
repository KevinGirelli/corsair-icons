"use client";
// Generated from icons/motion/user-round-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundPen as UserRoundPenStatic } from "@/registry/default/components/icons/user-round-pen";

export const UserRoundPen = /* @__PURE__ */ createAnimatedIcon(UserRoundPenStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [13, 22],
      run: [
        [0],
        [0.08, 0, 0, 6],
        [0.15, 0, 0, -3],
        [0.22, 0, 0, 6],
        [0.36, 0.4],
        [0.46, 1.2, 0, 10],
        [0.64, 1.2, 0, 10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [10, 21],
      run: [
        [0],
        [0.12],
        [0.34, 0, 0, 8],
        [0.44, 0, 0, 9],
        [0.56, 0, 0.4, -7],
        [0.68, 0, 0.4, -7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [10, 21],
      run: [
        [0],
        [0.12],
        [0.34, 0, 0, 6],
        [0.44, 0, 0, 6],
        [0.56, 0, 0, -3, 1, 0.95],
        [0.68, 0, 0, -3, 1, 0.95],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { UserRoundPen as UserRoundPenIcon };
