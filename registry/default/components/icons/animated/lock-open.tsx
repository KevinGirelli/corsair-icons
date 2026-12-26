"use client";
// Generated from icons/motion/lock-open.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LockOpen as LockOpenStatic } from "@/registry/default/components/icons/lock-open";

export const LockOpen = /* @__PURE__ */ createAnimatedIcon(LockOpenStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7, 11],
      run: [
        [0],
        [0.28, 0, 0, 10],
        [0.44, 0, 0, 10],
        [0.58, 0, 0, -17],
        [0.7, 0, 0, -9],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.46],
        [0.6, 0, 0, 0, 1.05, 0.92],
        [0.7, 0, 0, 0, 1.05, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { LockOpen as LockOpenIcon };
