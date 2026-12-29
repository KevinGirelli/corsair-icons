"use client";
// Generated from icons/motion/hand.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hand as HandStatic } from "@/registry/default/components/icons/hand";

export const Hand = /* @__PURE__ */ createAnimatedIcon(HandStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, -0.8, 0, 1, 1.04],
        [0.23, 0, -0.8, 8, 1, 1.04],
        [0.34, 0, -0.8, -8, 1, 1.04],
        [0.46, 0, -1, 8, 0.98, 1.07],
        [0.57, 0, -1, -8, 0.98, 1.07],
        [0.71, 0, 0.8, 0, 1.02, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Hand as HandIcon };
