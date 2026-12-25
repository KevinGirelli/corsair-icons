"use client";
// Generated from icons/motion/move-up-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MoveUpRight as MoveUpRightStatic } from "@/registry/default/components/icons/move-up-right";

export const MoveUpRight = /* @__PURE__ */ createAnimatedIcon(MoveUpRightStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.13, -2.4, 2.4],
        [0.26, 0.5, 2.4],
        [0.38, 0.5, -0.5],
        [0.5, 3.4, -0.5],
        [0.62, 3.4, -3.4],
        [0.69, 3.2, -3.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
  ],
});
export { MoveUpRight as MoveUpRightIcon };
