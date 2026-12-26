"use client";
// Generated from icons/motion/lock-keyhole-open.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LockKeyholeOpen as LockKeyholeOpenStatic } from "@/registry/default/components/icons/lock-keyhole-open";

export const LockKeyholeOpen = /* @__PURE__ */ createAnimatedIcon(LockKeyholeOpenStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.1, -1.4],
        [0.2, 1.2, -0.6],
        [0.3, -1, 0.8],
        [0.4, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [2],
      origin: [7, 10],
      run: [
        [0],
        [0.4],
        [0.5, 0, 0, -15],
        [0.6, 0, 0, -7],
        [0.7, 0, 0, -12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.05],
        [0.12, -0.6],
        [0.22, 0.6],
        [0.32, -0.6],
        [0.42, 0.6],
        [0.52, 0, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { LockKeyholeOpen as LockKeyholeOpenIcon };
