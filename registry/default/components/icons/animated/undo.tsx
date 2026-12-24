"use client";
// Generated from icons/motion/undo.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Undo as UndoStatic } from "@/registry/default/components/icons/undo";

export const Undo = /* @__PURE__ */ createAnimatedIcon(UndoStatic, {
  duration: 640,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1920,
  rests: true,
  tracks: [
    {
      origin: [12, 17],
      run: [
        [0],
        [0.2, 0, 0, 9],
        [0.44, 0, 0, -24],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [0],
      origin: [3, 13],
      run: [
        [0],
        [0.22, 0, 0, -10],
        [0.46, 0, 0, 16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { Undo as UndoIcon };
