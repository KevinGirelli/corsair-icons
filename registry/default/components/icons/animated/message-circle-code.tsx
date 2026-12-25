"use client";
// Generated from icons/motion/message-circle-code.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircleCode as MessageCircleCodeStatic } from "@/registry/default/components/icons/message-circle-code";

export const MessageCircleCode = /* @__PURE__ */ createAnimatedIcon(MessageCircleCodeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 12],
      run: [
        [0],
        [0.12, 0.6],
        [0.24, -1.6, 0, 0, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [14, 12],
      run: [
        [0],
        [0.32],
        [0.4, -0.6],
        [0.52, 1.6, 0, 0, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      origin: [2, 22],
      run: [
        [0],
        [0.2],
        [0.32, 0, 0, -6],
        [0.48],
        [0.6, 0, 0, 6],
        [0.76, 0, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MessageCircleCode as MessageCircleCodeIcon };
