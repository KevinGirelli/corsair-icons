"use client";
// Generated from icons/motion/pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pen as PenStatic } from "@/registry/default/components/icons/pen";

export const Pen = /* @__PURE__ */ createAnimatedIcon(PenStatic, {
  duration: 850,
  easing: "cubic-bezier(0.4, 0.2, 0.6, 0.8)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [3, 21],
      run: [
        [0],
        [0.14, 0.8, -2],
        [0.27, 2.2, -1.8, 1],
        [0.4, 2.2, 0.4, 2],
        [0.51, 0.2, 0.8, -4],
        [0.6, -0.4, -0.6, -7],
        [0.76, 2.2, -0.2, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Pen as PenIcon };
