"use client";
// Generated from icons/motion/playing-cards.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PlayingCards as PlayingCardsStatic } from "@/registry/default/components/icons/playing-cards";

export const PlayingCards = /* @__PURE__ */ createAnimatedIcon(PlayingCardsStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [14, 12],
      run: [
        [0],
        [0.14, 0, 0.3],
        [0.28],
        [0.43, 0, 0.3],
        [0.57],
        [0.75, 0, -1.2],
        [0.89, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [7, 12],
      run: [
        [0],
        [0.14, 0, -1],
        [0.28],
        [0.43, 0, -1.1],
        [0.57],
        [0.75, 0, -1.2],
        [0.89, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, -3],
        [0.28, 0, 0, 1],
        [0.43, 0, 0, -6.5],
        [0.57, 0, 0, 2],
        [0.75, 0, 0, 3],
        [0.89, 0, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { PlayingCards as PlayingCardsIcon };
