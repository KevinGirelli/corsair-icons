"use client";
// Generated from icons/motion/message-square-diff.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareDiff as MessageSquareDiffStatic } from "@/registry/default/components/icons/message-square-diff";

export const MessageSquareDiff = /* @__PURE__ */ createAnimatedIcon(MessageSquareDiffStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 9],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.18],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [12, 9],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.18, 0, 0, 0, 0.15, 0.15, 0],
        [0.2, 0, 0, 0, 0.2],
        [0.28],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1],
      origin: [10, 15],
      run: [
        [0],
        [0.4],
        [0.54, 0, 0, 0, 0.25, 1],
        [0.66, 0, 0, 0, 0.25, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.08],
        [0.24, 0, -1],
        [0.4],
        [0.56, 0, 1],
        [0.68, 0, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { MessageSquareDiff as MessageSquareDiffIcon };
