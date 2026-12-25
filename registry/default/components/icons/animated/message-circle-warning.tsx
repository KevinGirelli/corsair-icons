"use client";
// Generated from icons/motion/message-circle-warning.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircleWarning as MessageCircleWarningStatic } from "@/registry/default/components/icons/message-circle-warning";

export const MessageCircleWarning = /* @__PURE__ */ createAnimatedIcon(MessageCircleWarningStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 14],
      run: [
        [0],
        [0.1, 0, 0, -20],
        [0.24, 0, 0, 17],
        [0.4, 0, 0, -11],
        [0.56, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.14, 1.4],
        [0.28, -1.2],
        [0.44, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.12, 0, 0, 6],
        [0.26, 0, 0, -5],
        [0.42, 0, 0, 3],
        [0.58, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { MessageCircleWarning as MessageCircleWarningIcon };
