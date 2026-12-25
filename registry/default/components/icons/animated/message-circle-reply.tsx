"use client";
// Generated from icons/motion/message-circle-reply.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircleReply as MessageCircleReplyStatic } from "@/registry/default/components/icons/message-circle-reply";

export const MessageCircleReply = /* @__PURE__ */ createAnimatedIcon(MessageCircleReplyStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      run: [
        [0],
        [0.17, 1.4],
        [0.32, -1.8],
        [0.46, -1.6],
        [0.64, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.29],
        [0.42, 0, 0, -6],
        [0.62, 0, 0, 2.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MessageCircleReply as MessageCircleReplyIcon };
