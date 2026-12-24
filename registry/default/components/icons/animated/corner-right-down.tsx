"use client";
// Generated from icons/motion/corner-right-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CornerRightDown as CornerRightDownStatic } from "@/registry/default/components/icons/corner-right-down";

export const CornerRightDown = /* @__PURE__ */ createAnimatedIcon(CornerRightDownStatic, {
  duration: 640,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1920,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [15, 4],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.05, 0.86],
        [0.38, 0, 1.4, 0, 0.9, 1.1],
        [0.5, 0, 1.9, 0, 0.94, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [0],
      origin: [15, 20],
      run: [
        [0],
        [0.2, 0, -2.24, 0, 1.12, 1],
        [0.38, 0, 3, 0, 0.84, 1],
        [0.5, 0, 3.18, 0, 0.92, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { CornerRightDown as CornerRightDownIcon };
