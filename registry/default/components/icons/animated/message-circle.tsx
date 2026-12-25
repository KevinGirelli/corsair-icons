"use client";
// Generated from icons/motion/message-circle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircle as MessageCircleStatic } from "@/registry/default/components/icons/message-circle";

export const MessageCircle = /* @__PURE__ */ createAnimatedIcon(MessageCircleStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.2, 0, 0, -20, 0.4],
        [0.46, 0, 0, 9, 1.05],
        [0.66, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MessageCircle as MessageCircleIcon };
