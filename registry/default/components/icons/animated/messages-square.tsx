"use client";
// Generated from icons/motion/messages-square.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessagesSquare as MessagesSquareStatic } from "@/registry/default/components/icons/messages-square";

export const MessagesSquare = /* @__PURE__ */ createAnimatedIcon(MessagesSquareStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 15],
      run: [
        [0],
        [0.06],
        [0.2, 0, 0, 0, 0.3],
        [0.4, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [22, 22],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.46, 0, 0, 0, 0.3, 0.3, 0],
        [0.68, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MessagesSquare as MessagesSquareIcon };
