"use client";
// Generated from icons/motion/message-square-share.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareShare as MessageSquareShareStatic } from "@/registry/default/components/icons/message-square-share";

export const MessageSquareShare = /* @__PURE__ */ createAnimatedIcon(MessageSquareShareStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      run: [
        [0],
        [0.16, -1.2, 1.2],
        [0.36, 2, -2],
        [0.58, -0.4, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.2],
        [0.44, 1.1, -1.1],
        [0.66, -0.3, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { MessageSquareShare as MessageSquareShareIcon };
