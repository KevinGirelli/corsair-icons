"use client";
// Generated from icons/motion/thumbs-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ThumbsDown as ThumbsDownStatic } from "@/registry/default/components/icons/thumbs-down";

export const ThumbsDown = /* @__PURE__ */ createAnimatedIcon(ThumbsDownStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, -0.8, 18],
        [0.3, 0, -0.8, 14],
        [0.4, 0, -0.8, 18],
        [0.5, 0, -1, 15],
        [0.62, 0, 1.7],
        [0.72, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { ThumbsDown as ThumbsDownIcon };
