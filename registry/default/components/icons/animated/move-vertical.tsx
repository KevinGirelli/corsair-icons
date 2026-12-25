"use client";
// Generated from icons/motion/move-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MoveVertical as MoveVerticalStatic } from "@/registry/default/components/icons/move-vertical";

export const MoveVertical = /* @__PURE__ */ createAnimatedIcon(MoveVerticalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, 0, 0, 1, 0.8],
        [0.3, 0, -2.4],
        [0.45, 0, 0.6, 0, 1, 0.76],
        [0.62, 0, -4.4, 0, 1, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [12, 2],
      run: [
        [0],
        [0.15, 0, 4],
        [0.3, 0, -2.4],
        [0.45, 0, 5.4],
        [0.62, 0, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, 0, 0, 1.12, 0.94],
        [0.3, 0, -2.4, 0, 0.9, 1],
        [0.45, 0, 0.6, 0, 1.14, 0.92],
        [0.62, 0, -4.4, 0, 0.86, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { MoveVertical as MoveVerticalIcon };
