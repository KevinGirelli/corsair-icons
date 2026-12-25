"use client";
// Generated from icons/motion/message-square-warning.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareWarning as MessageSquareWarningStatic } from "@/registry/default/components/icons/message-square-warning";

export const MessageSquareWarning = /* @__PURE__ */ createAnimatedIcon(MessageSquareWarningStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.12, 0, -2.4],
        [0.24],
        [0.36, 0, -1.5],
        [0.47],
        [0.57, 0, -0.8],
        [0.67],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2, 1],
      origin: [12, 15],
      run: [
        [0],
        [0.12, 0, -2.4, -9],
        [0.25, 0, 0, 10],
        [0.37, 0, -1.5, -8],
        [0.48, 0, 0, 6],
        [0.62, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { MessageSquareWarning as MessageSquareWarningIcon };
