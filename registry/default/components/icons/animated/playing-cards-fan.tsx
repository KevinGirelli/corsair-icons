"use client";
// Generated from icons/motion/playing-cards-fan.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PlayingCardsFan as PlayingCardsFanStatic } from "@/registry/default/components/icons/playing-cards-fan";

export const PlayingCardsFan = /* @__PURE__ */ createAnimatedIcon(PlayingCardsFanStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 14],
      run: [
        [0],
        [0.13, 0, 0, -10, 0.94],
        [0.26, 0, 0, 10, 0.94],
        [0.39],
        [0.51, 0, 0, -14, 0.92],
        [0.64, 0, 0, 14, 0.92],
        [0.82, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.39, 0, 0.4],
        [0.51, 0, -0.3],
        [0.64, 0, -0.3],
        [0.82, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { PlayingCardsFan as PlayingCardsFanIcon };
