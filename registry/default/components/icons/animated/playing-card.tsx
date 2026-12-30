"use client";
// Generated from icons/motion/playing-card.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PlayingCard as PlayingCardStatic } from "@/registry/default/components/icons/playing-card";

export const PlayingCard = /* @__PURE__ */ createAnimatedIcon(PlayingCardStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.83, 0.98],
        [0.28, 0, 0, 0, 1.02, 1],
        [0.43, 0, 0, 0, 0.8, 0.95],
        [0.57, 0, 0, 0, 1.02, 1],
        [0.73, 0, 0, 0, 0.82, 0.97],
        [0.88, 0, 0, 0, 1.05, 0.98],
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
        [0.43, 0, 0, 4],
        [0.57, 0, 0, -1],
        [0.73, 0, -1.2],
        [0.88, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { PlayingCard as PlayingCardIcon };
