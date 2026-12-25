"use client";
// Generated from icons/motion/move-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MoveRight as MoveRightStatic } from "@/registry/default/components/icons/move-right";

export const MoveRight = /* @__PURE__ */ createAnimatedIcon(MoveRightStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 12],
      run: [
        [0],
        [0.18, 3.4, 0, 0, 0.76, 1],
        [0.35, 0.8, 0, 0, 1.04, 1],
        [0.53, 4.2, 0, 0, 0.77, 1],
        [0.7, 1.6, 0, 0, 1.04, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [22, 12],
      run: [
        [0],
        [0.18, -1.4, 0, 0, 1, 1.16],
        [0.35, 1.6, 0, 0, 1, 0.82],
        [0.53, -0.4, 0, 0, 1, 1.16],
        [0.7, 2.4, 0, 0, 1, 0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { MoveRight as MoveRightIcon };
