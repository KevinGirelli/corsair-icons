"use client";
// Generated from icons/motion/undo-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Undo2 as Undo2Static } from "@/registry/default/components/icons/undo-2";

export const Undo2 = /* @__PURE__ */ createAnimatedIcon(Undo2Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      origin: [11, 20],
      run: [
        [0],
        [0.16, 0, 0, -3, 0.92],
        [0.32, 0, 0, 9, 1.03],
        [0.47, 0, 0, -11],
        [0.62, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [4, 9],
      run: [
        [0],
        [0.2],
        [0.37, 0, 0, -16],
        [0.52, 0, 0, 18],
        [0.67, 0, 0, -10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { Undo2 as Undo2Icon };
