"use client";
// Generated from icons/motion/gem.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Gem as GemStatic } from "@/registry/default/components/icons/gem";

export const Gem = /* @__PURE__ */ createAnimatedIcon(GemStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 9],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.6, 1],
        [0.28, 0, 0, 0, 1.15, 1],
        [0.43, 0, 0, 0, 0.4, 1],
        [0.57, 0, 0, 0, 1.18, 1],
        [0.75, 0, 0, 0, 0.75, 1],
        [0.89, 0, 0, 0, 1.05, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, -3],
        [0.28, 0, 0, 2],
        [0.43, 0, 0, 4],
        [0.57, 0, 0, -3],
        [0.75, 0, -1.4, 0, 1.05],
        [0.89, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Gem as GemIcon };
