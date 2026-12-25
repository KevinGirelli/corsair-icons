"use client";
// Generated from icons/motion/mouse-pointer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MousePointer as MousePointerStatic } from "@/registry/default/components/icons/mouse-pointer";

export const MousePointer = /* @__PURE__ */ createAnimatedIcon(MousePointerStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [3, 3],
      run: [
        [0],
        [0.14, 0, 0, 4],
        [0.28, 0, 0, -6],
        [0.42, 0, 0, 4],
        [0.58, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12.586, 12.586],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.8],
        [0.26, 0.25, 0.25, -10, 1.15],
        [0.42, 0, 0, 0, 0.8],
        [0.56, 0.25, 0.25, -14, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MousePointer as MousePointerIcon };
