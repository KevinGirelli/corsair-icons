"use client";
// Generated from icons/motion/redo.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Redo as RedoStatic } from "@/registry/default/components/icons/redo";

export const Redo = /* @__PURE__ */ createAnimatedIcon(RedoStatic, {
  duration: 640,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1920,
  rests: true,
  tracks: [
    {
      origin: [12, 17],
      run: [
        [0],
        [0.2, 0, 0, -9],
        [0.44, 0, 0, 24],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [0],
      origin: [21, 13],
      run: [
        [0],
        [0.22, 0, 0, 10],
        [0.46, 0, 0, -16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { Redo as RedoIcon };
