"use client";
// Generated from icons/motion/message-square.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquare as MessageSquareStatic } from "@/registry/default/components/icons/message-square";

export const MessageSquare = /* @__PURE__ */ createAnimatedIcon(MessageSquareStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.17, 0, -2.4],
        [0.34, 0, 0, 0, 1.07, 0.88],
        [0.5, 0, -1.2],
        [0.64, 0, 0, 0, 1.03, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { MessageSquare as MessageSquareIcon };
