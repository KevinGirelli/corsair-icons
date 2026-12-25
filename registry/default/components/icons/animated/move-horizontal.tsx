"use client";
// Generated from icons/motion/move-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MoveHorizontal as MoveHorizontalStatic } from "@/registry/default/components/icons/move-horizontal";

export const MoveHorizontal = /* @__PURE__ */ createAnimatedIcon(MoveHorizontalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 1.4, -0.5, 13],
        [0.38, -1.6, -0.5, -14],
        [0.58, 1, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { MoveHorizontal as MoveHorizontalIcon };
