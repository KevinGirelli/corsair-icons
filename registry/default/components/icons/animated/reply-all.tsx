"use client";
// Generated from icons/motion/reply-all.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ReplyAll as ReplyAllStatic } from "@/registry/default/components/icons/reply-all";

export const ReplyAll = /* @__PURE__ */ createAnimatedIcon(ReplyAllStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [22, 18],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.86, 1],
        [0.34, 0, 0, 0, 1.06, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.18, 2.1],
        [0.34, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.31],
        [0.48, -2.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ReplyAll as ReplyAllIcon };
