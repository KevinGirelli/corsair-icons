"use client";
// Generated from icons/motion/message-circle-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircleX as MessageCircleXStatic } from "@/registry/default/components/icons/message-circle-x";

export const MessageCircleX = /* @__PURE__ */ createAnimatedIcon(MessageCircleXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [15, 9],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.2],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [9, 9],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.34, 0, 0, 0, 0.15, 0.15, 0],
        [0.36, 0, 0, 0, 0.2],
        [0.46],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.12],
        [0.24, 0, 0, -7],
        [0.36],
        [0.5, 0, 0, 7],
        [0.68, 0, 0, -3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MessageCircleX as MessageCircleXIcon };
