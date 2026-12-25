"use client";
// Generated from icons/motion/reply.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Reply as ReplyStatic } from "@/registry/default/components/icons/reply";

export const Reply = /* @__PURE__ */ createAnimatedIcon(ReplyStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [20, 18],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.93, 1],
        [0.28, 0, 0, 0, 1.11, 1],
        [0.42, 0, 0, 0, 0.96, 1],
        [0.56, 0, 0, 0, 1.11, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.14, 1.12],
        [0.28, -1.76],
        [0.42, 0.64],
        [0.56, -1.76],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Reply as ReplyIcon };
