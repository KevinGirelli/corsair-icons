"use client";
// Generated from icons/motion/message-circle-question-mark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircleQuestionMark as MessageCircleQuestionMarkStatic } from "@/registry/default/components/icons/message-circle-question-mark";

export const MessageCircleQuestionMark = /* @__PURE__ */ createAnimatedIcon(MessageCircleQuestionMarkStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.14, 0, 0, -15],
        [0.32, 0, 0, 12],
        [0.5, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.14, 0, -1],
        [0.24],
        [0.36, 0, -1],
        [0.46],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.16, 0, 0, 6],
        [0.34, 0, 0, -5],
        [0.52, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { MessageCircleQuestionMark as MessageCircleQuestionMarkIcon };
