"use client";
// Generated from icons/motion/shield-lock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldLock as ShieldLockStatic } from "@/registry/default/components/icons/shield-lock";

export const ShieldLock = /* @__PURE__ */ createAnimatedIcon(ShieldLockStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [15, 17],
      run: [
        [0],
        [0.09, 0, 0, -16],
        [0.17],
        [0.3],
        [0.38, 0, 0, -22],
        [0.46],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.09, 0, 0.7],
        [0.17],
        [0.3],
        [0.38, 0, 1],
        [0.46],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [8, 21],
      run: [
        [0],
        [0.05],
        [0.14, -0.6, 0, -4],
        [0.26, -0.3],
        [0.34, -0.3],
        [0.44, -1.4, 0, -7],
        [0.66, -1.4, 0, -5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ShieldLock as ShieldLockIcon };
