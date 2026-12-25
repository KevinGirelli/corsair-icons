"use client";
// Generated from icons/motion/message-square-reply.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareReply as MessageSquareReplyStatic } from "@/registry/default/components/icons/message-square-reply";

export const MessageSquareReply = /* @__PURE__ */ createAnimatedIcon(MessageSquareReplyStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [17, 14],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.35, 0.35, 0],
        [0.42, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.32],
        [0.46, -1.4],
        [0.66, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MessageSquareReply as MessageSquareReplyIcon };
