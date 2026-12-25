"use client";
// Generated from icons/motion/message-square-lock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareLock as MessageSquareLockStatic } from "@/registry/default/components/icons/message-square-lock";

export const MessageSquareLock = /* @__PURE__ */ createAnimatedIcon(MessageSquareLockStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.18, 0, 1.8],
        [0.32, 0, 1.8],
        [0.42],
        [0.52, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.4],
        [0.5, -1.3, -0.5],
        [0.68, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MessageSquareLock as MessageSquareLockIcon };
