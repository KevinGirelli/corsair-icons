"use client";
// Generated from icons/motion/key-square.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { KeySquare as KeySquareStatic } from "@/registry/default/components/icons/key-square";

export const KeySquare = /* @__PURE__ */ createAnimatedIcon(KeySquareStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [8, 16],
      run: [
        [0],
        [0.24, -1, 1],
        [0.31, -1, 1, 7],
        [0.52, -1, 1, 7],
        [0.62, -2.2, 2.2],
        [0.72, -2.1, 2.1, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { KeySquare as KeySquareIcon };
