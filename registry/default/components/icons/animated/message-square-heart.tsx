"use client";
// Generated from icons/motion/message-square-heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareHeart as MessageSquareHeartStatic } from "@/registry/default/components/icons/message-square-heart";

export const MessageSquareHeart = /* @__PURE__ */ createAnimatedIcon(MessageSquareHeartStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.14, 0, 0, -9, 0.84],
        [0.32, 0, -1.4, 12, 1.04],
        [0.56, 0, 0.1, -8, 0.93],
        [0.7, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.03, 0.94],
        [0.34, 0, -1.7],
        [0.54, 0, 0, 0, 1.04, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { MessageSquareHeart as MessageSquareHeartIcon };
