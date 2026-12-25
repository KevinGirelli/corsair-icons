"use client";
// Generated from icons/motion/message-square-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareOff as MessageSquareOffStatic } from "@/registry/default/components/icons/message-square-off";

export const MessageSquareOff = /* @__PURE__ */ createAnimatedIcon(MessageSquareOffStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.28],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.14],
        [0.34, 1.4, 1.4],
        [0.56, -0.3, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.14],
        [0.34, -1.4, -1.4],
        [0.56, 0.3, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { MessageSquareOff as MessageSquareOffIcon };
