"use client";
// Generated from icons/motion/lock-keyhole.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LockKeyhole as LockKeyholeStatic } from "@/registry/default/components/icons/lock-keyhole";

export const LockKeyhole = /* @__PURE__ */ createAnimatedIcon(LockKeyholeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 16],
      run: [
        [0],
        [0.12, -2.6],
        [0.21, -2.6],
        [0.33, 2.6],
        [0.42, 2.6],
        [0.52, 0, 0, 0, 1.6],
        [0.62, 0, -1.6, 0, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.52],
        [0.62, 0, -1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { LockKeyhole as LockKeyholeIcon };
