"use client";
// Generated from icons/motion/mouse-pointer-2-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MousePointer2Off as MousePointer2OffStatic } from "@/registry/default/components/icons/mouse-pointer-2-off";

export const MousePointer2Off = /* @__PURE__ */ createAnimatedIcon(MousePointer2OffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.12, 1.7, -0.7],
        [0.24, -0.7, 1.7],
        [0.36, 1.7, -0.7],
        [0.48, -0.7, 1.7],
        [0.6, 1.7, -0.7],
        [0.74, -0.4, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1, 0],
      run: [
        [0],
        [0.12, -0.8, 0.8],
        [0.24, 0.8, -0.8],
        [0.36, -0.8, 0.8],
        [0.48, 0.8, -0.8],
        [0.6, -0.8, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { MousePointer2Off as MousePointer2OffIcon };
