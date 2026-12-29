"use client";
// Generated from icons/motion/thumbs-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ThumbsUp as ThumbsUpStatic } from "@/registry/default/components/icons/thumbs-up";

export const ThumbsUp = /* @__PURE__ */ createAnimatedIcon(ThumbsUpStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [7, 22],
      run: [
        [0],
        [0.12, 0, 0, -6],
        [0.23, 0, 0, 4],
        [0.34, 0, 0, -6],
        [0.5, 0.4, -1.2, 8],
        [0.7, 0, 0.6, 3, 1.03, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { ThumbsUp as ThumbsUpIcon };
