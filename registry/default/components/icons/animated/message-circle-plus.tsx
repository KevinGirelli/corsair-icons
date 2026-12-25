"use client";
// Generated from icons/motion/message-circle-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCirclePlus as MessageCirclePlusStatic } from "@/registry/default/components/icons/message-circle-plus";

export const MessageCirclePlus = /* @__PURE__ */ createAnimatedIcon(MessageCirclePlusStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.14, 0, 0, 0, 0.15, 0.15, 0],
        [0.16, 0, 0, 0, 0.2],
        [0.26],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.42, 0, 0, 0, 0.15, 0.15, 0],
        [0.44, 0, 0, 0, 0.2],
        [0.54],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.86],
        [0.3, 0, 0, 0, 0.94],
        [0.42, 0, 0, 0, 0.94],
        [0.6, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MessageCirclePlus as MessageCirclePlusIcon };
