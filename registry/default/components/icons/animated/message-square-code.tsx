"use client";
// Generated from icons/motion/message-square-code.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareCode as MessageSquareCodeStatic } from "@/registry/default/components/icons/message-square-code";

export const MessageSquareCode = /* @__PURE__ */ createAnimatedIcon(MessageSquareCodeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.5, 0.5, 0],
        [0.24, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [17, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.38, 0, 0, 0, 0.5, 0.5, 0],
        [0.52, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.12],
        [0.24, 0, 0, 0, 1.03, 0.91],
        [0.4],
        [0.52, 0, 0, 0, 1.03, 0.91],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MessageSquareCode as MessageSquareCodeIcon };
