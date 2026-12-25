"use client";
// Generated from icons/motion/message-circle-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircleOff as MessageCircleOffStatic } from "@/registry/default/components/icons/message-circle-off";

export const MessageCircleOff = /* @__PURE__ */ createAnimatedIcon(MessageCircleOffStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.28],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1],
      origin: [2, 22],
      run: [
        [0],
        [0.16],
        [0.32, -1.2, 1],
        [0.44, -1.2, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [18, 6],
      run: [
        [0],
        [0.2],
        [0.34, 1.2, -1],
        [0.48, 1.2, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MessageCircleOff as MessageCircleOffIcon };
