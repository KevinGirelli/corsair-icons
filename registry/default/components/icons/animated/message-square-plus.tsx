"use client";
// Generated from icons/motion/message-square-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquarePlus as MessageSquarePlusStatic } from "@/registry/default/components/icons/message-square-plus";

export const MessageSquarePlus = /* @__PURE__ */ createAnimatedIcon(MessageSquarePlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [9, 11],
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
      parts: [1],
      origin: [12, 8],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.38, 0, 0, 0, 0.15, 0.15, 0],
        [0.4, 0, 0, 0, 0.2],
        [0.5],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.14],
        [0.26, 0, 0, 0, 1.04, 0.91],
        [0.44],
        [0.56, 0, 0, 0, 1.04, 0.91],
        [0.74, 0, 0, 0, 0.99, 1.03],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MessageSquarePlus as MessageSquarePlusIcon };
