"use client";
// Generated from icons/motion/move-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MoveDown as MoveDownStatic } from "@/registry/default/components/icons/move-down";

export const MoveDown = /* @__PURE__ */ createAnimatedIcon(MoveDownStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 2],
      run: [
        [0],
        [0.18, 0, 3.4, 0, 1, 0.76],
        [0.35, 0, 0.8, 0, 1, 1.04],
        [0.53, 0, 4.2, 0, 1, 0.77],
        [0.7, 0, 1.6, 0, 1, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.18, 0, -1.4, 0, 1.16, 1],
        [0.35, 0, 1.6, 0, 0.82, 1],
        [0.53, 0, -0.4, 0, 1.16, 1],
        [0.7, 0, 2.4, 0, 0.82, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { MoveDown as MoveDownIcon };
