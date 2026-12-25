"use client";
// Generated from icons/motion/message-square-more.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareMore as MessageSquareMoreStatic } from "@/registry/default/components/icons/message-square-more";

export const MessageSquareMore = /* @__PURE__ */ createAnimatedIcon(MessageSquareMoreStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.08, 0, 0, 0, 0.5],
        [0.2, 0, 0, 0, 1.45],
        [0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.16],
        [0.24, 0, 0, 0, 0.5],
        [0.36, 0, 0, 0, 1.45],
        [0.56],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.32],
        [0.4, 0, 0, 0, 0.5],
        [0.52, 0, 0, 0, 1.45],
        [0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.98, 1.03],
        [0.56, 0, 0, 0, 0.98, 1.03],
        [0.72, 0, 0, 0, 1.03, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MessageSquareMore as MessageSquareMoreIcon };
