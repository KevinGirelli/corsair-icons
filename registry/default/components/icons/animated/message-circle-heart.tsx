"use client";
// Generated from icons/motion/message-circle-heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircleHeart as MessageCircleHeartStatic } from "@/registry/default/components/icons/message-circle-heart";

export const MessageCircleHeart = /* @__PURE__ */ createAnimatedIcon(MessageCircleHeartStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 17],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.16],
        [0.28, 0, 0, 0, 0.94],
        [0.44, 0, 0, 0, 1.09],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.08],
        [0.22, 0, 0, -6],
        [0.36, 0, 0, 1],
        [0.52, 0, 0, -4],
        [0.7, 0, 0, 1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { MessageCircleHeart as MessageCircleHeartIcon };
