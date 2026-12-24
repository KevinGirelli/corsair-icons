"use client";
// Generated from icons/motion/key-round.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { KeyRound as KeyRoundStatic } from "@/registry/default/components/icons/key-round";

export const KeyRound = /* @__PURE__ */ createAnimatedIcon(KeyRoundStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.16, 1.3, -1.3],
        [0.34, -0.9, 0.9],
        [0.4, -0.9, 0.9],
        [0.58, -0.6, 0.4, 17],
        [0.66, -0.6, 0.4, 14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
  ],
});
export { KeyRound as KeyRoundIcon };
