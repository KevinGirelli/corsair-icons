"use client";
// Generated from icons/motion/vote.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Vote as VoteStatic } from "@/registry/default/components/icons/vote";

export const Vote = /* @__PURE__ */ createAnimatedIcon(VoteStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 19],
      run: [
        [0],
        [0.24, 0, -2.4],
        [0.44, 0, 0.4, 0, 1.03, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, -2.4],
        [0.44, 0, 0.8, 0, 0.8],
        [0.66, 0, 0, 0, 1.22],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 19],
      run: [
        [0],
        [0.42],
        [0.56, 0, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Vote as VoteIcon };
