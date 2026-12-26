"use client";
// Generated from icons/motion/mouse-pointer-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MousePointer2 as MousePointer2Static } from "@/registry/default/components/icons/mouse-pointer-2";

export const MousePointer2 = /* @__PURE__ */ createAnimatedIcon(MousePointer2Static, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [4, 4],
      run: [
        [0],
        [0.12, 1.2, 1.2, 0, 0.94],
        [0.21, 1.2, 1.2, -6, 0.94],
        [0.3, 1.2, 1.2, 6, 0.94],
        [0.38, 1.2, 1.2, -6, 0.94],
        [0.46, 1.6, 1.6, 4, 0.92],
        [0.6, -1.9, -1.9, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MousePointer2 as MousePointer2Icon };
