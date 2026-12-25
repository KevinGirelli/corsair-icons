"use client";
// Generated from icons/motion/message-circle-more.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircleMore as MessageCircleMoreStatic } from "@/registry/default/components/icons/message-circle-more";

export const MessageCircleMore = /* @__PURE__ */ createAnimatedIcon(MessageCircleMoreStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.138, 0, -2.4],
        [0.2668, 0, 0.8],
        [0.46],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.12],
        [0.258, 0, -2.4],
        [0.3868, 0, 0.8],
        [0.58],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.24],
        [0.378, 0, -2.4],
        [0.5068, 0, 0.8],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.46],
        [0.64, 0, 0, -7],
        [0.82, 0, 0, 3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MessageCircleMore as MessageCircleMoreIcon };
