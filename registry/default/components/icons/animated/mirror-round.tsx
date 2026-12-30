"use client";
// Generated from icons/motion/mirror-round.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MirrorRound as MirrorRoundStatic } from "@/registry/default/components/icons/mirror-round";

export const MirrorRound = /* @__PURE__ */ createAnimatedIcon(MirrorRoundStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 4],
      origin: [12, 18],
      run: [
        [0],
        [0.13, 0, 0, -3, 1.04],
        [0.24, 0, 0, -1, 0.99],
        [0.38, 0, 0, 4, 1.08],
        [0.49, 0, 0, 5, 1.08],
        [0.64, 0, 0, -8, 0.9],
        [0.82, 0, 0, 3, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.38, 0, 0, 1.5],
        [0.49, 0, 0, 2],
        [0.64, -1, 0, -3],
        [0.82, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MirrorRound as MirrorRoundIcon };
