"use client";
// Generated from icons/motion/lock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Lock as LockStatic } from "@/registry/default/components/icons/lock";

export const Lock = /* @__PURE__ */ createAnimatedIcon(LockStatic, {
  duration: 700,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 11],
      run: [
        [0],
        [0.1, 0, 0.5],
        [0.32, 0, -2.8],
        [0.44, 0, -2.6],
        [0.58, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.54],
        [0.6504, 0, 0.4, 0, 1.05, 0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
  tone: [0],
});
export { Lock as LockIcon };
