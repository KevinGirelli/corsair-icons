"use client";
// Generated from icons/motion/message-square-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareDot as MessageSquareDotStatic } from "@/registry/default/components/icons/message-square-dot";

export const MessageSquareDot = /* @__PURE__ */ createAnimatedIcon(MessageSquareDotStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [19, 9],
      run: [
        [0],
        [0.14, 0, -2.6],
        [0.28, 0, 0.5, 0, 0.92],
        [0.42, 0, -1.4],
        [0.54, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [2, 19],
      run: [
        [0],
        [0.26],
        [0.36, 0, 1.3],
        [0.5],
        [0.62, 0, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MessageSquareDot as MessageSquareDotIcon };
