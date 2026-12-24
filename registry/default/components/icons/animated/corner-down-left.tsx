"use client";
// Generated from icons/motion/corner-down-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CornerDownLeft as CornerDownLeftStatic } from "@/registry/default/components/icons/corner-down-left";

export const CornerDownLeft = /* @__PURE__ */ createAnimatedIcon(CornerDownLeftStatic, {
  duration: 640,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1920,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [20, 15],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.86, 1.05],
        [0.38, -1.4, 0, 0, 1.1, 0.9],
        [0.5, -1.9, 0, 0, 1.08, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [4, 15],
      run: [
        [0],
        [0.2, 2.24, 0, 0, 1, 1.12],
        [0.38, -3, 0, 0, 1, 0.84],
        [0.5, -3.18, 0, 0, 1, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { CornerDownLeft as CornerDownLeftIcon };
