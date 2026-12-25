"use client";
// Generated from icons/motion/messages-circle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessagesCircle as MessagesCircleStatic } from "@/registry/default/components/icons/messages-circle";

export const MessagesCircle = /* @__PURE__ */ createAnimatedIcon(MessagesCircleStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 16],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.8],
        [0.3, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [22, 22],
      run: [
        [0],
        [0.32],
        [0.44, 0, 0, 0, 0.8],
        [0.62, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MessagesCircle as MessagesCircleIcon };
