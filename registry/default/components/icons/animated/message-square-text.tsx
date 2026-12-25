"use client";
// Generated from icons/motion/message-square-text.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareText as MessageSquareTextStatic } from "@/registry/default/components/icons/message-square-text";

export const MessageSquareText = /* @__PURE__ */ createAnimatedIcon(MessageSquareTextStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [7, 7],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.24],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1],
      origin: [7, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.26, 0, 0, 0, 0.15, 0.15, 0],
        [0.28, 0, 0, 0, 0.2],
        [0.46],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [7, 15],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.48, 0, 0, 0, 0.15, 0.15, 0],
        [0.5, 0, 0, 0, 0.2],
        [0.6],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.58],
        [0.7, 0, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MessageSquareText as MessageSquareTextIcon };
